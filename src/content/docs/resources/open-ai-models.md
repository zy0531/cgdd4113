---
title: Open AI models
description: The open-weight AI models used in CGDD 4113, with GPU needs and license notes.
sidebar:
  order: 3
---

CGDD 4113 uses open-weight AI models as production tools. You run them through
notebooks or node-based tools (JupyterLab, ComfyUI, Gradio), then finish the work
in Blender. Access details are given in class.

Last verified 2026-12-14. Models and licenses change often. Always read the
license on the model card before using an output outside class.

| Stage | Model | GPU memory (approx.) | License |
|---|---|---|---|
| Concept image | FLUX.2 [klein] 4B | 8 to 13 GB | Apache 2.0 |
| Concept image | FLUX.2 [dev] | 20 GB (4-bit) to 90 GB | Non-commercial (outputs may be used) |
| 3D shape | TRELLIS.2-4B | 24 GB+ | MIT (image encoder under Meta's DINOv3 license) |
| 3D shape | Hunyuan3D 2.1 | 10 GB (shape), 29 GB with texture | Tencent community license. Not licensed in the EU, UK, or South Korea |
| 3D shape | TripoSG | 8 GB+ | MIT (check model card) |
| 3D shape | Stable Fast 3D | ~6 GB | Stability AI Community License |
| Texture | Hunyuan3D-Paint 2.1, TRELLIS.2 | 21 to 24 GB+ | As above |
| Rigging | UniRig | 8 GB+ | MIT |
| Motion from text | HY-Motion 1.0 | 24 to 26 GB | Tencent community license |
| Motion from video | GVHMR | To be measured | Research and non-commercial use only |
| Motion from video | SAM 3D Body | To be measured | SAM License (access request required) |

## What "open" means

- **Open weights** means you can download and run the model.
- **Open license** means you may use it for a given purpose. These are different.
- Some licenses allow commercial use (MIT, Apache 2.0). Some do not (FLUX.2 dev,
  GVHMR). Some exclude regions (Hunyuan3D). Check before you ship a game.

## Sources

1. FLUX.2 klein 4B model card. https://huggingface.co/black-forest-labs/FLUX.2-klein-4B
2. TRELLIS.2 and Hunyuan3D 2.1 comparison. https://image3d.io/compare/hunyuan3d-2-1-vs-trellis-2-2026/
3. UniRig. https://github.com/VAST-AI-Research/UniRig
4. HY-Motion 1.0. https://github.com/Tencent-Hunyuan/HY-Motion-1.0
5. SAM 3D Body. https://huggingface.co/facebook/sam-3d-body-dinov3
