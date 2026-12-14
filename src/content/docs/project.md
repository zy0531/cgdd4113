---
title: Final Project
description: One asset set, two outputs. A real-time asset pack running in an engine, and a trailer rendered in Blender.
---

## The brief

Imagine you have built a 3D **game, training app, simulation, or XR experience**.
You will not build the whole experience. You will build its **assets** and show
them off in two ways.

1. **Real-time asset pack.** Your assets run in Unity, Unreal, or Godot (your
   choice) within a performance budget you set for a target device. Every hero
   asset is also exported as a GLB file and checked in a web viewer.
2. **Trailer.** A 30-second to 2-minute trailer rendered in Blender from the same
   assets. You may edit and add audio in a video editor such as DaVinci Resolve
   or Adobe Premiere Pro. The experience is 3D, so the trailer must show 3D work.

The same assets do both jobs. That is how studios work. The trailer shows what
the assets can look like at their best. The asset pack proves they hold up in
real time.

## Team

- Up to two members. Solo work is allowed.
- Choose a team name and a title for your imagined experience.
- Sign up by the end of Week 4. Students who have not signed up work solo.

## Requirements

| Requirement | Trailer | Real-time pack |
|---|---|---|
| Humanoid model with appropriate animation | Yes | Yes |
| Non-humanoid model with appropriate animation | Yes | Yes |
| Polygon models | Yes | Yes |
| NURBS or curve-based models (converted to mesh for real time) | Yes | Yes |
| Materials and textures (PBR, metal/roughness) | Yes | Yes |
| Dynamic effect (simulation or physics) | Yes | Baked or runtime |
| Camera depth-of-field effect | Yes | Optional |
| A clear narrative for the imagined experience | Yes | Shown in the demo scene |
| Performance budget met on the target device | | Yes |
| LODs for hero assets | | Yes |
| AI use log and evidence table | Yes | Yes |

Freedom comes with responsibility. Tell a thoughtful story that fits your
audience.

## Performance budget

At the proposal, pick a **target device** and set a **budget sheet** for it.
Examples of starting budgets from platform guidance:

| Target | Frame rate | Draw calls | Triangles per frame |
|---|---|---|---|
| Meta Quest 3 (standalone XR) | 72 Hz minimum, 90 Hz recommended | under 200 | under 1.5M |
| Meta Quest 2 | 72 Hz minimum | under 100 | under 750K |
| PC game / PC VR | 60 to 90+ Hz | 500 to 1,000 | 1M to 2M |

Source: Meta developer guidance (updated May 2026). Treat these as starting
points. Profile on the device.

Your sheet also sets per-asset limits (triangles, materials, texture size,
bones) and a texture memory total.

## Evidence table

Your report includes one row per asset.

| Asset | Method (hand / AI / AI + fix) | Tools | Budget met? | Evidence (render, wireframe, profiler shot) | Trailer timestamp |
|---|---|---|---|---|---|

## Milestones

| When | Milestone | Deliverable |
|---|---|---|
| Week 4 | Team sign-up | Team name, members |
| Week 7 | Proposal presentation (15 min + 3 min feedback) | Slides, storyboard, asset list, budget sheet |
| Week 13 | R-Lab | One AI-generated asset made game-ready |
| Week 14 | Final presentation (15 min + 3 min Q&A) | Trailer, live real-time demo |
| Finals week | Final package | Asset pack, GLBs, .blend files, trailer, report |

### Proposal presentation (Week 7, 15 minutes)

- Your team, the experience, and the trailer idea. Genre, scenario, characters, maps.
- The story (setup, conflict, climax, resolution).
- Sketches or mock-up screens. They can be rough.
- Art style (low-poly, realistic, anime, cartoony) with one or two sample images.
- Audio plan (music, sound effects).
- Asset list, with the method you plan for each (hand, AI, AI + fix).
- **Target device and budget sheet.**
- Expected technical and design challenges, and how you will handle them.
- Rendering environment, machine specs, and estimated render time.
- Schedule as a Gantt chart.

### Final presentation (Week 14, 15 minutes)

- Show the trailer.
- Run the real-time demo live and show profiler numbers against your budget.
- Walk through the design. Did you reach your goals?
- Technical and design challenges.
- Retrospective and future work.

## Final package

- Trailer video.
- Real-time project (engine project or build) and a GLB for each hero asset.
- Blender files, zipped with textures packed.
- Proposal and final presentation slides.
- Report. Introduction, team roles, design (narrative, aesthetic, technical),
  workflow and tools, budget results, AI use log, evidence table, retrospective,
  and future work.

## Tips

- Plans change during production. That is normal.
- Do the assignments. They are the building blocks, and you may reuse your
  assignment models in the project.
- Pre-made assets are allowed only to support the narrative. Credit them.
- Do one thing well. A tight story, strong visuals, sound that fits, and an
  immersive feel beat a long list of half-done features.
- Keep it doable. Time and resources are limited.
- Render often, and test on your target device often.
- Document your process. Store assets in shared, backed-up storage or Git with
  LFS.

## Inspiration

- [Half-Life: Alyx trailer](https://www.youtube.com/watch?v=h23q_E5lWqs), a strong example of real-time 3D art in VR.
- Past CGDD 4113 trailers appear on the [Showcase](../showcase/) as students opt in.
