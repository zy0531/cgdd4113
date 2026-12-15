---
title: Coming from Maya
description: Maya terms and their Blender equivalents, for students who learned Maya first.
sidebar:
  order: 2
---

Earlier offerings of CGDD 4113 used Autodesk Maya. This table maps common Maya
terms to Blender 5.x. Last verified 2026-12-14.

| Maya | Blender |
|---|---|
| .mb / .ma | .blend |
| Project window | Project folder + relative paths, **Pack Resources** |
| Channel Box | Sidebar (<kbd>N</kbd>) › Item |
| Attribute Editor | Properties editor |
| Display layers | Collections |
| Hotbox (Space) | Pie menus, <kbd>F3</kbd> search |
| W / E / R | <kbd>G</kbd> / <kbd>R</kbd> / <kbd>S</kbd> |
| Display modes 4 / 5 / 6 / 7 | Wireframe / Solid / Material Preview / Rendered |
| Soft Selection (B) | Proportional Editing (<kbd>O</kbd>) |
| Frame selected (F) | <kbd>Numpad .</kbd> |
| Create Reference | File › Link + Library Override |
| Construction history | Modifier stack |
| Freeze Transformations | Apply › All Transforms (<kbd>Ctrl</kbd>+<kbd>A</kbd>) |
| Duplicate Special | Array modifier, linked duplicate (<kbd>Alt</kbd>+<kbd>D</kbd>) |
| Multi-Cut / Insert Edge Loop | Knife (<kbd>K</kbd>) / Loop Cut (<kbd>Ctrl</kbd>+<kbd>R</kbd>) |
| Quad Draw | Poly Build tool + face snapping |
| Make Live | Snap To › Face Project + Shrinkwrap modifier |
| Remesh / Retopologize | Voxel Remesh / QuadriFlow Remesh |
| Smooth Preview (3) / Smooth | Subdivision Surface modifier, live / applied |
| Combine / Booleans | Join (<kbd>Ctrl</kbd>+<kbd>J</kbd>) / Boolean modifier |
| Delete Edge | Dissolve Edges (<kbd>Ctrl</kbd>+<kbd>X</kbd>) |
| NURBS Revolve | Screw modifier or Spin tool |
| NURBS Extrude along path | Curve Bevel (Round or Object), Curve to Mesh node |
| NURBS Loft | Bridge Edge Loops |
| Convert NURBS to Polygons | Object › Convert › Mesh |
| UV Editor / UV Toolkit | UV Editor (UV Editing workspace) |
| Cut UV Edges | Mark Seam (<kbd>U</kbd> › Mark Seam) |
| Sew UV Edges | Clear Seam, or Stitch (<kbd>V</kbd>) in the UV Editor |
| Unfold | Unwrap (<kbd>U</kbd>): Angle Based, Conformal, Minimum Stretch |
| Automatic Mapping | Smart UV Project |
| Layout | Pack Islands |
| Texel Density (Set) | Average Islands Scale, or the UniV add-on |
| Checker Map | Image › New › Color Grid, Display Stretch overlay |
| Transfer Maps | Cycles Bake, Selected to Active |
| Hypershade | Shader Editor |
| aiStandardSurface / Arnold | Principled BSDF / Cycles and EEVEE |
| Skydome light | World › Environment Texture |
| Set Key (S) | Insert Keyframe (<kbd>I</kbd>) |
| Time Slider | Timeline |
| Graph Editor tangents (Spline, Linear, Stepped, Break) | Interpolation (<kbd>T</kbd>) and handle types (<kbd>V</kbd>): Bézier, Linear, Constant, Vector, Free |
| Squash deformer | Maintain Volume constraint on a scaled control, or Simple Deform modifier |
| NURBS circle controllers | Empty › Circle, or custom bone shapes |
| Trax Editor / Time Editor | Nonlinear Animation (NLA) editor |
| Quick Rig / HumanIK | Rigify |
| Joints, IK Handle, Pole Vector | Bones, IK constraint, Pole Target |
| Bind Skin | Parent with Automatic Weights |
| nCloth / Bifrost / Bullet | Cloth / Mantaflow / Rigid Body |
| Playblast | View › Viewport Render Animation |
| Skeleton › Create Joints | Add › Armature, then <kbd>E</kbd> to extrude bones |
| Mirror Joints | <kbd>Shift</kbd>+<kbd>E</kbd> with X-Axis Mirror, or Armature › Symmetrize |
| Paint Skin Weights | Weight Paint mode |
| Quick Rig / HumanIK | Rigify (Human Meta-Rig › Generate Rig) |
| IK Handle (Rotate-Plane Solver) | IK bone constraint (<kbd>Shift</kbd>+<kbd>I</kbd>) with Chain Length and Pole Target |
| Pole Vector constraint | IK constraint › Pole Target |
| Set Preferred Angle | Bend the joint slightly in Edit Mode |
| NURBS controller curves | Custom bone shapes |
| Bake Simulation | Pose › Animation › Bake Action |
| Game Exporter | File › Export › glTF 2.0 or FBX |
| Sculpting tools | Sculpt Mode |
| nCloth › Create nCloth | Physics › Cloth |
| nConstraint › Point to Surface | Cloth › Shape › Pin Group |
| Create Passive Collider | Physics › Collision |
| Nucleus wind | Force Field › Wind |
| Create › Cameras › Camera | <kbd>Shift</kbd>+<kbd>A</kbd> › Camera |
| Look Through Selected | <kbd>Ctrl</kbd>+<kbd>Numpad 0</kbd> |
| Camera and Aim | Track To constraint |
| Attach to Motion Path | Follow Path constraint |
| Arnold camera depth of field | Camera › Depth of Field |
| Sequencer (camera shots) | Markers › Bind Camera to Markers, or Video Sequencer scene strips |
| Fluids › 3D Container + Emitter | Quick Effects › Quick Smoke (Domain + Flow) |
| Container Auto Resize | Domain › Adaptive Domain |
| Bifrost Liquid | Quick Effects › Quick Liquid |
| Bifrost Collider | Physics › Fluid › Effector |
| Effects › Shatter | Cell Fracture extension |
| Bullet Rigid Set / Passive | Rigid Body › Add Active / Add Passive |
| Bullet Initially Sleeping | Rigid Body › Dynamics › Start Deactivated |
| Arnold Gaussian Splat | File › Import (PLY, SPZ, glTF splats), point cloud type 3D Gaussian Splats |
