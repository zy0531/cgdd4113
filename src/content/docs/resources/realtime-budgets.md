---
title: Real-time budgets
description: Starting performance budgets for games, simulation, and XR, and what drives them.
sidebar:
  order: 4
---

Real-time assets must render a whole frame in milliseconds. A budget sets limits
before you build. Last verified 2026-12-14.

| Target | Frame rate | Frame time | Draw calls | Triangles per frame |
|---|---|---|---|---|
| Meta Quest 3 | 72 Hz minimum, 90 Hz recommended | 13.8 ms at 72 Hz | under 200 | under 1.5M |
| Meta Quest 2 | 72 Hz minimum | 13.8 ms | under 100 | under 750K |
| PC VR (Meta's Unreal guidance) | 90 Hz | 11.1 ms | 500 to 1,000 | 1M to 2M |

These are starting points. Community guides disagree widely, so profile on the
device.

## What costs time

- **Triangles.** Cut them with retopology, decimation, and LODs.
- **Draw calls.** Roughly one per object per material. Merge meshes and share materials and atlases.
- **Texture memory.** Size textures to their screen size. Pack channels (AO, roughness, metal in one map). Compress (KTX2/Basis Universal for web and XR).
- **Skinning.** Fewer bones, at most 4 influences per vertex.
- **Simulation.** Bake it to animation or flipbooks when you can.

## Sources

1. Meta, Device-specific optimization (Quest 3 vs Quest 2). https://developers.meta.com/vr/resources/device-optimization-comparison/
2. Meta, PC-VR testing and performance analysis. https://developers.meta.com/vr/documentation/unreal/unreal-debug-rift/
