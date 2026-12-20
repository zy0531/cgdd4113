"""CGDD 4113 E5: key a face in Blender from a CSV of 68 Android XR blendshape values.

How to use (Blender 5.3):
  1. Select the face mesh. It needs shape keys named after either standard:
       - Android XR 68 (brow_lowerer_l, BrowLowererL, ... any case, with or without underscores), or
       - Apple ARKit 52 (browDownLeft, mouthSmileLeft, ...).
  2. Scripting workspace > Open this file > set CSV_PATH below > Run Script.
  3. Press Space to play. The keys are on the shape key Value channels (Dope Sheet > Shape Key Editor).
  4. Export: File > Export > glTF 2.0 (.glb), Animation on. Shape keys become morph targets
     and the keyed performance plays in the web viewer, Unity, Unreal, and Godot.
"""
import bpy, csv, math

CSV_PATH = "//my_face_openxr.csv"    # // means "next to this .blend file"
START_FRAME = 1
HEAD_BONE = ""                       # optional: name of a head bone in the armature to rotate
STRENGTH = 1.0                       # scale all values (0.8 tones the performance down)

# Android XR name -> ARKit name(s) that use it (person's own left/right)
AN2AR = {
    'brow_lowerer_l': ['browDownLeft'], 'brow_lowerer_r': ['browDownRight'],
    'inner_brow_raiser_l': ['browInnerUp'], 'inner_brow_raiser_r': ['browInnerUp'],
    'outer_brow_raiser_l': ['browOuterUpLeft'], 'outer_brow_raiser_r': ['browOuterUpRight'],
    'eyes_closed_l': ['eyeBlinkLeft'], 'eyes_closed_r': ['eyeBlinkRight'],
    'eyes_look_down_l': ['eyeLookDownLeft'], 'eyes_look_down_r': ['eyeLookDownRight'],
    'eyes_look_up_l': ['eyeLookUpLeft'], 'eyes_look_up_r': ['eyeLookUpRight'],
    'eyes_look_right_l': ['eyeLookInLeft'], 'eyes_look_left_l': ['eyeLookOutLeft'],
    'eyes_look_left_r': ['eyeLookInRight'], 'eyes_look_right_r': ['eyeLookOutRight'],
    'lid_tightener_l': ['eyeSquintLeft'], 'lid_tightener_r': ['eyeSquintRight'],
    'upper_lid_raiser_l': ['eyeWideLeft'], 'upper_lid_raiser_r': ['eyeWideRight'],
    'cheek_puff_l': ['cheekPuff'], 'cheek_puff_r': ['cheekPuff'],
    'cheek_raiser_l': ['cheekSquintLeft'], 'cheek_raiser_r': ['cheekSquintRight'],
    'nose_wrinkler_l': ['noseSneerLeft'], 'nose_wrinkler_r': ['noseSneerRight'],
    'jaw_drop': ['jawOpen'], 'jaw_thrust': ['jawForward'],
    'jaw_sideways_left': ['jawLeft'], 'jaw_sideways_right': ['jawRight'],
    'lips_toward': ['mouthClose'], 'mouth_left': ['mouthLeft'], 'mouth_right': ['mouthRight'],
    'lip_funneler_lt': ['mouthFunnel'], 'lip_funneler_rt': ['mouthFunnel'],
    'lip_funneler_lb': ['mouthFunnel'], 'lip_funneler_rb': ['mouthFunnel'],
    'lip_pucker_l': ['mouthPucker'], 'lip_pucker_r': ['mouthPucker'],
    'lip_corner_puller_l': ['mouthSmileLeft'], 'lip_corner_puller_r': ['mouthSmileRight'],
    'lip_corner_depressor_l': ['mouthFrownLeft'], 'lip_corner_depressor_r': ['mouthFrownRight'],
    'dimpler_l': ['mouthDimpleLeft'], 'dimpler_r': ['mouthDimpleRight'],
    'lip_stretcher_l': ['mouthStretchLeft'], 'lip_stretcher_r': ['mouthStretchRight'],
    'lip_suck_lt': ['mouthRollUpper'], 'lip_suck_rt': ['mouthRollUpper'],
    'lip_suck_lb': ['mouthRollLower'], 'lip_suck_rb': ['mouthRollLower'],
    'chin_raiser_t': ['mouthShrugUpper'], 'chin_raiser_b': ['mouthShrugLower'],
    'lip_pressor_l': ['mouthPressLeft'], 'lip_pressor_r': ['mouthPressRight'],
    'lower_lip_depressor_l': ['mouthLowerDownLeft'], 'lower_lip_depressor_r': ['mouthLowerDownRight'],
    'upper_lip_raiser_l': ['mouthUpperUpLeft'], 'upper_lip_raiser_r': ['mouthUpperUpRight'],
    'tongue_out': ['tongueOut'],
    # Android XR only (no ARKit partner): cheek_suck_l/r, lip_tightener_l/r, tongue_left/right/up/down
}

norm = lambda s: s.lower().replace('_', '').replace(' ', '')

obj = bpy.context.active_object
assert obj and obj.type == 'MESH' and obj.data.shape_keys, "Select the face mesh (it needs shape keys)."
keys = {norm(k.name): k for k in obj.data.shape_keys.key_blocks[1:]}   # skip Basis

# read the CSV
path = bpy.path.abspath(CSV_PATH)
with open(path, newline='') as fh:
    rows = [r for r in csv.reader(fh) if r and not r[0].startswith('#')]
header, data = rows[0], rows[1:]
fps = 30.0
with open(path) as fh:
    first = fh.readline()
    if first.startswith('# fps='):
        fps = float(first.split('=')[1])
scene = bpy.context.scene
scene.render.fps = round(fps)

shape_cols = [c for c in header if c not in ('frame', 'head_rx', 'head_ry', 'head_rz')]
direct = {c: keys[norm(c)] for c in shape_cols if norm(c) in keys}
arkit = {}                                   # ARKit key -> list of Android columns that feed it
for c in shape_cols:
    for a in AN2AR.get(c, []):
        if norm(a) in keys and c not in direct:
            arkit.setdefault(a, []).append(c)
print(f"Rig has {len(keys)} shape keys. Matched {len(direct)} Android XR names directly, "
      f"{len(arkit)} ARKit names through the mapping.")
if not direct and not arkit:
    raise RuntimeError("No shape key names matched. Rename your keys to Android XR or ARKit names.")

col = {c: i for i, c in enumerate(header)}
for r in data:
    f = START_FRAME + int(r[col['frame']])
    for c, kb in direct.items():
        kb.value = max(0.0, min(1.0, float(r[col[c]]) * STRENGTH))
        kb.keyframe_insert('value', frame=f)
    for a, cs in arkit.items():
        kb = keys[norm(a)]
        kb.value = max(0.0, min(1.0, sum(float(r[col[c]]) for c in cs) / len(cs) * STRENGTH))
        kb.keyframe_insert('value', frame=f)

# optional head rotation on a bone
arm = obj.find_armature()
if HEAD_BONE and arm and HEAD_BONE in arm.pose.bones and 'head_rx' in col:
    pb = arm.pose.bones[HEAD_BONE]; pb.rotation_mode = 'AXIS_ANGLE'
    for r in data:
        x, y, z = (float(r[col[k]]) for k in ('head_rx', 'head_ry', 'head_rz'))
        ang = math.sqrt(x * x + y * y + z * z)
        pb.rotation_axis_angle = (ang, x / ang, y / ang, z / ang) if ang > 1e-6 else (0.0, 0.0, 1.0, 0.0)
        pb.keyframe_insert('rotation_axis_angle', frame=START_FRAME + int(r[col['frame']]))

scene.frame_start = START_FRAME
scene.frame_end = START_FRAME + len(data) - 1
print(f"Keyed {len(data)} frames at {fps} fps.")
