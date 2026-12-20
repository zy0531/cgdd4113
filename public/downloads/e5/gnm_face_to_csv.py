r"""CGDD 4113 E5: turn a face video into 68 Android XR blendshape values per frame.

Runs Google GNM Prediction (Apache 2.0) on your own GPU (tested target: NVIDIA RTX 4090).
Based on gnm/prediction/examples/fit_gnm_to_video.py from https://github.com/google/GNM.

Setup (once):
  git clone https://github.com/google/gnm.git && cd gnm
  pip install -e ".[predict-all]"
  pip install -U "jax[cuda12]"          # lets the JAX fitter use the GPU

Run from the gnm folder:
  python gnm_face_to_csv.py --input=my_face.mp4 --output=my_face_openxr.csv --fps=30

Output: a CSV with one row per frame:
  frame, 68 shape columns (brow_lowerer_l ... tongue_down, values 0 to 1),
  head_rx, head_ry, head_rz (axis-angle, radians)
Bring it into Blender with openxr_csv_to_blender.py.
"""
from collections.abc import Sequence
import csv

from absl import app, flags
from gnm.prediction import gnm_loader
from gnm.prediction.fitter import collection as collection_module
from gnm.prediction.fitter import first_order_fitter, forward
from gnm.prediction.fitter import parameters as parameters_module
from gnm.prediction.fitter import sample_data_loader
from gnm.prediction.fitter.losses import face_losses
from gnm.prediction.fitter.processors import box as box_processor
from gnm.prediction.fitter.processors import gmr as gmr_processor
from gnm.prediction.fitter.processors import intrinsics, landmark_weights
from gnm.prediction.fitter.processors import landmarks as landmarks_processor
from gnm.prediction.fitter.processors import pipeline as pipeline_module
from gnm.prediction.fitter.processors import pnp_initializer
from gnm.prediction.fitter.scenarios import collection_builder, presets, scenario
from gnm.prediction.models import catalog
from gnm.prediction.predictors import gmr, landmarks
from gnm.prediction.predictors.detectors import sliding_window_detector
from gnm.prediction.predictors.trackers import landmark_tracker
from gnm.shape import gnm_jax, gnm_numpy
from gnm.shape.conversion.openxr import openxr_conversion
from gnm.shape.conversion.openxr.pca_to_openxr.postprocessing import animation_signal_postprocessor
import numpy as np

_INPUT = flags.DEFINE_string('input', 'video/set_01/clip_01.mp4', 'Your video, or a GNM sample name.')
_OUTPUT = flags.DEFINE_string('output', 'face_openxr.csv', 'CSV to write.')
_MAX_FRAMES = flags.DEFINE_integer('max_frames', None, 'Limit frames for a quick test.')
_FPS = flags.DEFINE_float('fps', 30.0, 'Frame rate of your video (written to the CSV header).')

V4, HEAD = gnm_numpy.GNMMajorVersion.V4, gnm_numpy.GNMVariant.HEAD


def main(argv: Sequence[str]) -> None:
  del argv
  sample = sample_data_loader.load_sample(_INPUT.value, max_frames=_MAX_FRAMES.value)

  # 1. Models (downloaded once into ~/.cache/gnm)
  landmark_model = landmarks.LandmarkModel.from_remote(version=V4, variant=HEAD, preset=catalog.LandmarkModelPreset.VIT_LARGE)
  gmr_model = gmr.GMRModel.from_remote(version=V4, variant=HEAD, preset=catalog.GMRModelPreset.VIT_LARGE,
                                       signature='inference_with_camera_to_image')
  gnm_np = gnm_loader.load_gnm_from_remote(gnm_numpy.GNM, version=V4, variant=HEAD)
  gnm_jnp = gnm_jax.GNM.from_gnm(gnm_np)

  # 2. Track the face and fit GNM Head to every frame (same pipeline as the official example)
  detector = sliding_window_detector.SlidingWindowDetector(model=landmark_model)
  tracker = landmark_tracker.LandmarkTracker(model=landmark_model, detector=detector, verbose=True)
  builder = collection_builder.CollectionBuilder.from_scenario(
      scenario.Scenario.SINGLE_PERSON_VIDEO, gnm_np=gnm_np, image_processor=sample.image_processor)
  fitter = first_order_fitter.FirstOrderFitter(
      stages=presets.video_preset(),
      forward_fn=lambda p, c: forward.landmark_fitting_forward(gnm_jnp=gnm_jnp, parameters=p, collection=c),
      losses=face_losses.build_face_loss(gnm_np=gnm_np), verbose=True)
  pipeline = pipeline_module.ProcessorPipeline(processors=(
      builder.processors[0],
      box_processor.DetectorTrackerBoxProcessor(tracker=tracker),
      landmarks_processor.DenseLandmarksProcessor(model=landmark_model, refinement_steps=1),
      *builder.processors[1:],
      landmark_weights.OutOfFrameWeightsProcessor(),
      intrinsics.IntrinsicsFromImageSizeProcessor(),
      gmr_processor.GMRProcessor(model=gmr_model, gnm_np=gnm_np),
      pnp_initializer.GNMPnPInitializer(gnm_np=gnm_np),
      fitter,
  ))
  observations, fitted = pipeline.process(collection_module.Collection(), parameters_module.FittingParameters())

  # 3. 383 GNM expression numbers per frame -> 68 named Android XR shapes
  g = fitted.gnm.broadcast_to((1, observations.num_frames, 1))
  expressions = np.asarray(g.expression.value, dtype=np.float32)[0, :, 0]   # (frames, 383)
  rotations = np.asarray(g.rotations.value, dtype=np.float32)[0, :, 0]      # (frames, joints, 3)
  joints = list(gnm_np.joint_names)
  conv = openxr_conversion.OpenXRConversion.from_remote(V4)
  raw = conv.pca_to_openxr(expressions,
                           left_eye_rotation=rotations[:, joints.index('left_eye'), :],
                           right_eye_rotation=rotations[:, joints.index('right_eye'), :])
  post = [animation_signal_postprocessor.SelectiveSmoothingPostprocessor(),
          animation_signal_postprocessor.TonguePostprocessor(),
          animation_signal_postprocessor.EyeWinkPostprocessor()]
  frames = []
  for f in raw:
    for p in post:
      f = p.postprocess(f)
    frames.append(f)
  values = np.stack(frames)                                                  # (frames, 68)
  names = list(gnm_numpy.GNM.from_remote(version=V4, variant=gnm_numpy.GNMVariant.OPENXR_HEAD).expression_names)
  head = rotations[:, joints.index('head') if 'head' in joints else 0, :]

  # 4. Write the CSV
  with open(_OUTPUT.value, 'w', newline='') as fh:
    w = csv.writer(fh)
    w.writerow([f'# fps={_FPS.value}'])
    w.writerow(['frame', *names, 'head_rx', 'head_ry', 'head_rz'])
    for i in range(values.shape[0]):
      w.writerow([i, *[f'{v:.4f}' for v in values[i]], *[f'{v:.5f}' for v in head[i]]])
  print(f'Wrote {values.shape[0]} frames x {len(names)} shapes to {_OUTPUT.value}')


if __name__ == '__main__':
  app.run(main)
