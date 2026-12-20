---
title: Face blendshape standards
description: The Apple ARKit 52 and Android XR 68 face blendshape names, and how they map onto each other.
sidebar:
  order: 5
---

Face trackers and AI models send one number (0 to 1) per **named** shape, every frame. Name your shape keys with one of these sets and the data plays on your face. Left and right are the **person's own** left and right in both sets. Used in [E5 Facial Expression Animation](../../modules/e5-facial-expression-animation/).

## Apple ARKit: 52

Source: [Apple ARKit BlendShapeLocation](https://developer.apple.com/documentation/arkit/arfaceanchor/blendshapelocation).

| Region | Count | Names |
|---|---|---|
| Brows | 5 | `browDownLeft`, `browDownRight`, `browInnerUp`, `browOuterUpLeft`, `browOuterUpRight` |
| Eyes | 14 | `eyeBlinkLeft`, `eyeBlinkRight`, `eyeLookDownLeft`, `eyeLookDownRight`, `eyeLookInLeft`, `eyeLookInRight`, `eyeLookOutLeft`, `eyeLookOutRight`, `eyeLookUpLeft`, `eyeLookUpRight`, `eyeSquintLeft`, `eyeSquintRight`, `eyeWideLeft`, `eyeWideRight` |
| Cheeks | 3 | `cheekPuff`, `cheekSquintLeft`, `cheekSquintRight` |
| Nose | 2 | `noseSneerLeft`, `noseSneerRight` |
| Jaw | 4 | `jawOpen`, `jawLeft`, `jawRight`, `jawForward` |
| Mouth and chin | 23 | `mouthSmileLeft`, `mouthSmileRight`, `mouthFrownLeft`, `mouthFrownRight`, `mouthDimpleLeft`, `mouthDimpleRight`, `mouthStretchLeft`, `mouthStretchRight`, `mouthPucker`, `mouthFunnel`, `mouthRollUpper`, `mouthRollLower`, `mouthPressLeft`, `mouthPressRight`, `mouthClose`, `mouthLowerDownLeft`, `mouthLowerDownRight`, `mouthUpperUpLeft`, `mouthUpperUpRight`, `mouthLeft`, `mouthRight`, `mouthShrugUpper`, `mouthShrugLower` |
| Tongue | 1 | `tongueOut` |

## Android XR (OpenXR `XR_ANDROID_face_tracking`): 68

Source: [Android XR face tracking](https://developer.android.com/develop/xr/jetpack-xr-sdk/arcore/face) (the official table groups them as 20 upper face, 43 lower face, 5 tongue; the regions below are for reading). Google GNM outputs this set.

| Region | Count | Names |
|---|---|---|
| Brows | 6 | `brow_lowerer_l`, `brow_lowerer_r`, `inner_brow_raiser_l`, `inner_brow_raiser_r`, `outer_brow_raiser_l`, `outer_brow_raiser_r` |
| Eyes | 14 | `eyes_closed_l`, `eyes_closed_r`, `eyes_look_down_l`, `eyes_look_down_r`, `eyes_look_left_l`, `eyes_look_left_r`, `eyes_look_right_l`, `eyes_look_right_r`, `eyes_look_up_l`, `eyes_look_up_r`, `lid_tightener_l`, `lid_tightener_r`, `upper_lid_raiser_l`, `upper_lid_raiser_r` |
| Cheeks | 6 | `cheek_puff_l`, `cheek_puff_r`, `cheek_raiser_l`, `cheek_raiser_r`, `cheek_suck_l`, `cheek_suck_r` |
| Nose | 2 | `nose_wrinkler_l`, `nose_wrinkler_r` |
| Jaw | 4 | `jaw_drop`, `jaw_sideways_left`, `jaw_sideways_right`, `jaw_thrust` |
| Mouth and chin | 31 | `lip_corner_puller_l`, `lip_corner_puller_r`, `lip_corner_depressor_l`, `lip_corner_depressor_r`, `dimpler_l`, `dimpler_r`, `lip_stretcher_l`, `lip_stretcher_r`, `lip_pucker_l`, `lip_pucker_r`, `lip_funneler_lt`, `lip_funneler_rt`, `lip_funneler_lb`, `lip_funneler_rb`, `lip_suck_lt`, `lip_suck_rt`, `lip_suck_lb`, `lip_suck_rb`, `lip_pressor_l`, `lip_pressor_r`, `lip_tightener_l`, `lip_tightener_r`, `lips_toward`, `lower_lip_depressor_l`, `lower_lip_depressor_r`, `upper_lip_raiser_l`, `upper_lip_raiser_r`, `mouth_left`, `mouth_right`, `chin_raiser_t`, `chin_raiser_b` |
| Tongue | 5 | `tongue_out`, `tongue_left`, `tongue_right`, `tongue_up`, `tongue_down` |

## ARKit to Android XR mapping

All 52 ARKit names map onto 60 Android XR names. When one ARKit name covers several Android XR names, copy the same value to each. Going the other way, average them. This is the course mapping used by `openxr_csv_to_blender.py`: check eye directions on your own rig.

| ARKit | Android XR |
|---|---|
| `browDownLeft` | `brow_lowerer_l` |
| `browDownRight` | `brow_lowerer_r` |
| `browInnerUp` | `inner_brow_raiser_l`, `inner_brow_raiser_r` |
| `browOuterUpLeft` | `outer_brow_raiser_l` |
| `browOuterUpRight` | `outer_brow_raiser_r` |
| `eyeBlinkLeft` | `eyes_closed_l` |
| `eyeBlinkRight` | `eyes_closed_r` |
| `eyeLookDownLeft` | `eyes_look_down_l` |
| `eyeLookDownRight` | `eyes_look_down_r` |
| `eyeLookInLeft` | `eyes_look_right_l` |
| `eyeLookInRight` | `eyes_look_left_r` |
| `eyeLookOutLeft` | `eyes_look_left_l` |
| `eyeLookOutRight` | `eyes_look_right_r` |
| `eyeLookUpLeft` | `eyes_look_up_l` |
| `eyeLookUpRight` | `eyes_look_up_r` |
| `eyeSquintLeft` | `lid_tightener_l` |
| `eyeSquintRight` | `lid_tightener_r` |
| `eyeWideLeft` | `upper_lid_raiser_l` |
| `eyeWideRight` | `upper_lid_raiser_r` |
| `cheekPuff` | `cheek_puff_l`, `cheek_puff_r` |
| `cheekSquintLeft` | `cheek_raiser_l` |
| `cheekSquintRight` | `cheek_raiser_r` |
| `noseSneerLeft` | `nose_wrinkler_l` |
| `noseSneerRight` | `nose_wrinkler_r` |
| `jawOpen` | `jaw_drop` |
| `jawLeft` | `jaw_sideways_left` |
| `jawRight` | `jaw_sideways_right` |
| `jawForward` | `jaw_thrust` |
| `mouthSmileLeft` | `lip_corner_puller_l` |
| `mouthSmileRight` | `lip_corner_puller_r` |
| `mouthFrownLeft` | `lip_corner_depressor_l` |
| `mouthFrownRight` | `lip_corner_depressor_r` |
| `mouthDimpleLeft` | `dimpler_l` |
| `mouthDimpleRight` | `dimpler_r` |
| `mouthStretchLeft` | `lip_stretcher_l` |
| `mouthStretchRight` | `lip_stretcher_r` |
| `mouthPucker` | `lip_pucker_l`, `lip_pucker_r` |
| `mouthFunnel` | `lip_funneler_lt`, `lip_funneler_rt`, `lip_funneler_lb`, `lip_funneler_rb` |
| `mouthRollUpper` | `lip_suck_lt`, `lip_suck_rt` |
| `mouthRollLower` | `lip_suck_lb`, `lip_suck_rb` |
| `mouthPressLeft` | `lip_pressor_l` |
| `mouthPressRight` | `lip_pressor_r` |
| `mouthClose` | `lips_toward` |
| `mouthLowerDownLeft` | `lower_lip_depressor_l` |
| `mouthLowerDownRight` | `lower_lip_depressor_r` |
| `mouthUpperUpLeft` | `upper_lip_raiser_l` |
| `mouthUpperUpRight` | `upper_lip_raiser_r` |
| `mouthLeft` | `mouth_left` |
| `mouthRight` | `mouth_right` |
| `mouthShrugUpper` | `chin_raiser_t` |
| `mouthShrugLower` | `chin_raiser_b` |
| `tongueOut` | `tongue_out` |

**Android XR only (no ARKit partner):** `cheek_suck_l`, `cheek_suck_r`, `lip_tightener_l`, `lip_tightener_r`, `tongue_left`, `tongue_right`, `tongue_up`, `tongue_down`.

## Other sets

- **Meta Quest Pro:** 70 expressions in OpenXR `XR_FB_face_tracking2`, including tongue. Visemes come from `XR_META_face_tracking_visemes`.
- **Spelling differs by file.** `brow_lowerer_l`, `BROW_LOWERER_L`, and `BrowLowererL` are the same shape. Compare names in lowercase without underscores.
- Google's sample avatars spell the 68 in CamelCase, and four tongue shapes use older names (`TongueTipAlveolar` and others).

## Downloads

- [GNM head with all 68 shape keys (GLB)](../../models/gnm/gnm_openxr_head.glb), Google GNM Head v4 OpenXR variant, Apache 2.0.
- [Blender importer](../../downloads/e5/openxr_csv_to_blender.py), [GPU script](../../downloads/e5/gnm_face_to_csv.py), [Colab cell](../../downloads/e5/colab_export_cell.py).
