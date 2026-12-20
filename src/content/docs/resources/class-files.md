---
title: Class files
description: Starter models, textures, reference sheets, scripts, and templates for every hands-on lesson in CGDD 4113.
sidebar:
  order: 1
---

Every practice and lab in the course has the files it needs. Files made for this
course are free to use in class and in your projects. Outside files keep their own
license, listed next to each one.

**Models open in Blender 5** with File › Import › glTF 2.0 or Wavefront (.obj).
They come in at real scale in meters, standing up.

Each file becomes available when its lesson opens in class. Until then its link does not work.

## Models made for the course

| File | Lessons | What it is |
|---|---|---|
| [raw_ai_creature.glb](../../downloads/b3/raw_ai_creature.glb) | B3, R3 | Stands in for a raw image-to-3D result: 150,884 triangles, one shell, no UVs, per-vertex color, a lumpy surface |
| [chair_dense.glb](../../downloads/r2/chair_dense.glb) | R1 | A dense chair, 60,000 triangles, for the LOD chain |
| [crate.obj](../../downloads/c3/crate.obj), [crate_small.obj](../../downloads/c3/crate_small.obj) | C3, F1 | 0.6 m and 0.4 m crates in quads, no UVs |
| [barrel.obj](../../downloads/c3/barrel.obj) | C3 | A 0.9 m barrel, 24 sides, all quads, no UVs |
| [bake_panel_high.glb](../../downloads/c4/bake_panel_high.glb) | C4 | High poly sci-fi panel, 160,000 triangles |
| [bake_panel_low.obj](../../downloads/c4/bake_panel_low.obj) | C4 | Its low poly: 6 quads with UVs ready |
| [mannequin_apose.glb](../../downloads/e1/mannequin_apose.glb) | E1 to E4, F1 | A 1.74 m A-pose figure, 9,000 triangles, no rig |
| [gnm_openxr_head.glb](../../models/gnm/gnm_openxr_head.glb) | E5 | Google's GNM head with 68 named shape keys. Apache 2.0 |

## Textures and reference sheets

| File | Lessons | What it is |
|---|---|---|
| [uv_checker_2k.png](../../downloads/c3/uv_checker_2k.png) | C3, C4 | Labeled UV checker, 2048 px |
| [mug_reference.png](../../downloads/refs/mug_reference.png) | B2 | Mug, front and top views on a 1 cm grid |
| [pawn_reference.png](../../downloads/refs/pawn_reference.png) | B4 | Chess pawn with its profile points |
| [wineglass_reference.png](../../downloads/refs/wineglass_reference.png) | B4 | Wine glass with a two-wall profile |

## Scripts

Open a script in Blender's **Scripting** workspace, read it, then run it with
<kbd>Alt</kbd>+<kbd>P</kbd>.

| File | Lessons | What it does |
|---|---|---|
| [room_script.py](../../downloads/a2/room_script.py) | A2 | Builds the simple room from the slides |
| [ball_rig.py](../../downloads/d1/ball_rig.py) | D1, D2 | Ball with Move, Squash, and Rotate controls. Squash keeps its volume |
| [openxr_csv_to_blender.py](../../downloads/e5/openxr_csv_to_blender.py) | E5 | Keys a face's shape keys from a CSV |
| [gnm_face_to_csv.py](../../downloads/e5/gnm_face_to_csv.py) | E5 | Video to face CSV on a GPU |
| [colab_export_cell.py](../../downloads/e5/colab_export_cell.py) | E5 | The same CSV from Google Colab |

## Templates

| File | When | What it is |
|---|---|---|
| [pitch_outline.md](../../downloads/project/pitch_outline.md) | Week 3 | Seven slides for the project pitch |
| [asset_list.csv](../../downloads/project/asset_list.csv) | Week 3 on | Every asset, its owner, its budget, and its status |
| [ai_use_log.csv](../../downloads/project/ai_use_log.csv) | All term | One row per AI use: tool, license, prompt, what you fixed |
| [alpha_outline.md](../../downloads/project/alpha_outline.md) | Week 11 | Outline for the Alpha Presentation |
| [revision_plan.csv](../../downloads/project/revision_plan.csv) | Weeks 12, 14 | Findings, counts, changes, and owners |
| [shot_list_template.csv](../../downloads/f2/shot_list_template.csv) | F2 | One row per shot |
| [device_log_template.csv](../../downloads/r4/device_log_template.csv) | Week 13 | One row per device in the Device Lab |
| [playtest_feedback_form.md](../../downloads/r4/playtest_feedback_form.md) | Week 14 | The eight playtest questions |
| [playtest_summary_template.csv](../../downloads/r4/playtest_summary_template.csv) | Week 14 | All players' answers in one table |

## Free outside assets

| Asset | Lessons | License |
|---|---|---|
| [Croissant](https://polyhaven.com/a/croissant), [Light bulb 01](https://polyhaven.com/a/lightbulb_01) | A1, C1 | CC0 ([Poly Haven](https://polyhaven.com/license)) |
| [Studio Small 09 HDRI](https://polyhaven.com/a/studio_small_09) | C1 | CC0 |
| [Red Brick](https://polyhaven.com/a/red_brick) | C2 | CC0 |
| [Universal Base Characters (Quaternius)](https://quaternius.com/packs/universalbasecharacters.html) | E1 to E4 | CC0 |
| [Bandai Namco Research Motion Dataset](https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset) | E3, E4 | CC BY-NC 4.0: credit it, no commercial use |
| [GNM avatars](https://github.com/google/GNM/releases/tag/openxr-avatars-v1) | E5 | Apache 2.0 |
