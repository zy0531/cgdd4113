# CGDD 4113 E5: Colab fallback. Paste this as a NEW cell at the end of Google's
# GNM Prediction notebook (gnm/prediction/demos/gnm_prediction_demo.ipynb),
# after you have run Section 3 Scenario 3 (video fit) and Section 4 (OpenXR mapping)
# on your own video. It writes the same CSV as gnm_face_to_csv.py and downloads it.

import csv
import numpy as np

fps = 30.0  # @param {type:"number"}  frame rate of your video
out_name = "my_face_openxr.csv"  # @param {type:"string"}

values = np.asarray(postprocessed_openxr_sequence, dtype=np.float32)   # (frames, 68), made by Section 4
names = list(openxr_gnm.expression_names)                              # the 68 Android XR names
joints = list(gnm_np.joint_names)
head = video_rotations[:, joints.index("head") if "head" in joints else 0, :]

with open(out_name, "w", newline="") as fh:
    w = csv.writer(fh)
    w.writerow([f"# fps={fps}"])
    w.writerow(["frame", *names, "head_rx", "head_ry", "head_rz"])
    for i in range(values.shape[0]):
        w.writerow([i, *[f"{v:.4f}" for v in values[i]], *[f"{v:.5f}" for v in head[i]]])
print(f"Wrote {values.shape[0]} frames x {len(names)} shapes to {out_name}")

from google.colab import files
files.download(out_name)   # the file lands in your Downloads folder; open Blender next
