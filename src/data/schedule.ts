// Spring 2027 schedule. Dates from the KSU Registrar Spring 2027 calendar
// (classes Jan 11 to Apr 26, spring break Mar 1 to 7, finals Apr 27 to May 3).
// Meeting days assumed Tue/Thu like Fall 2026. Confirm when the section is posted.

export interface Session {
  code: string;      // module code, e.g. "A1"
  title: string;
  slug?: string;     // lesson page under /modules/, when published
  deck?: string;     // slide deck under /slides/ (no .html), when a deck exists before its page
}

export interface Week {
  week: number | null;     // null for breaks and finals
  start: string;           // ISO date of the Monday
  label?: string;          // used for breaks / finals rows
  sessions: Session[];
  ai?: string;             // AI step this week
  realtime?: string;       // real-time check this week
  due?: string;
}

export const term = {
  name: 'Spring 2027',
  firstDay: '2027-01-11',
  lastDay: '2027-04-26',
  finals: 'Apr 27 to May 3, 2027',
  meeting: 'Tue/Thu (time and room to be confirmed)',
};

export const schedule: Week[] = [
  { week: 1, start: '2027-01-11',
    sessions: [
      { code: 'A1', title: 'Intro to 3D Modeling & Animation', slug: 'modules/a1-intro', deck: 'a1-intro' },
      { code: 'A2', title: 'Blender Basics', slug: 'modules/a2-blender-basics', deck: 'a2-blender-basics' },
    ],
    ai: 'AI policy, AI use log, open-model licensing',
    realtime: 'Offline render vs real-time frame budget',
    due: 'Kick-off survey, syllabus quiz, A2 practice' },
  { week: 2, start: '2027-01-18',
    sessions: [ { code: 'R1', title: 'Real-Time Assets: Budgets, Formats & LOD', slug: 'modules/r1-real-time-assets', deck: 'r1-real-time-assets' }, { code: 'R2', title: 'Export & Check Lab', slug: 'modules/r2-export-check-lab', deck: 'r2-export-check-lab' } ],
    ai: 'Audit an AI-generated mesh against a budget', realtime: 'Export GLB, view it on the web, build an LOD chain',
    due: 'R2 lab: room exported as GLB with LODs' },
  { week: 3, start: '2027-01-25',
    sessions: [ { code: 'B1', title: 'Polygon Modeling', slug: 'modules/b1-polygon-modeling', deck: 'b1-polygon-modeling' }, { code: 'B2', title: 'Modeling Guidelines & Topology', slug: 'modules/b2-modeling-guidelines-topology', deck: 'b2-modeling-guidelines-topology' } ],
    ai: 'Concept and reference images (FLUX.2 klein)', realtime: 'Triangle counts and the Statistics overlay' },
  { week: 4, start: '2027-02-01',
    sessions: [ { code: 'B3', title: 'Retopology', slug: 'modules/b3-retopology', deck: 'b3-retopology' }, { code: 'B4', title: 'Curves & NURBS', slug: 'modules/b4-curves-nurbs', deck: 'b4-curves-nurbs' } ],
    ai: 'Image-to-3D (TRELLIS.2, Hunyuan3D), then retopologize', realtime: 'Retopology to a triangle budget' },
  { week: 5, start: '2027-02-08',
    sessions: [ { code: 'C1', title: 'Lighting & Materials', slug: 'modules/c1-lighting-materials', deck: 'c1-lighting-materials' }, { code: 'C2', title: 'PBR Texture Maps', slug: 'modules/c2-pbr-texture-maps', deck: 'c2-pbr-texture-maps' } ],
    ai: 'AI PBR textures vs scanned maps', realtime: 'PBR that survives glTF export',
    due: 'Assignment 1: Hard-surface model; team sign-up' },
  { week: 6, start: '2027-02-15',
    sessions: [ { code: 'C3', title: 'UV Unwrapping', slug: 'modules/c3-uv-unwrapping', deck: 'c3-uv-unwrapping' }, { code: 'C4', title: 'Texture Painting & Baking', slug: 'modules/c4-texture-painting-baking', deck: 'c4-texture-painting-baking' } ],
    ai: 'AI texturing on student UVs', realtime: 'Texel density, texture memory, normal baking for LODs' },
  { week: 7, start: '2027-02-22',
    sessions: [ { code: 'MID', title: 'Midterm Exam' }, { code: 'D1', title: 'Keyframes & Graph Editor', slug: 'modules/d1-keyframes-graph-editor', deck: 'd1-keyframes-graph-editor' } ],
    ai: 'LLM-written Blender Python for keys', realtime: 'Animation clips and frame rates in engines',
    due: 'Assignment 2: Still-life scene' },
  { week: null, start: '2027-03-01', label: 'Spring Break (no classes)', sessions: [] },
  { week: 8, start: '2027-03-08',
    sessions: [ { code: 'PRJ1', title: 'Proposal Presentations (both days)' } ],
    realtime: 'Target platform, format, and budget sheet', due: 'Proposal, storyboard, asset budget sheet' },
  { week: 9, start: '2027-03-15',
    sessions: [ { code: 'D2', title: 'Animation Principles & Bouncing Ball', slug: 'modules/d2-animation-principles-bouncing-ball', deck: 'd2-animation-principles-bouncing-ball' }, { code: 'B5', title: 'Organic Character Modeling', slug: 'modules/b5-organic-character-modeling', deck: 'b5-organic-character-modeling' } ],
    ai: 'AI motion references; AI character vs hand base mesh', realtime: 'Clip length and looping; deformation topology' },
  { week: 10, start: '2027-03-22',
    sessions: [ { code: 'E1', title: 'Rigging & Skinning', slug: 'modules/e1-rigging-skinning', deck: 'e1-rigging-skinning' }, { code: 'E2', title: 'Inverse Kinematics & Controls', slug: 'modules/e2-inverse-kinematics', deck: 'e2-inverse-kinematics-controls' } ],
    ai: 'UniRig auto-rig vs Rigify', realtime: 'Bone count, influences per vertex',
    due: 'Assignment 3: Bouncing balls' },
  { week: 11, start: '2027-03-29',
    sessions: [ { code: 'E3', title: 'Character Animation & Export', slug: 'modules/e3-character-animation-export', deck: 'e3-character-animation-export' }, { code: 'E5', title: 'Facial Expression Animation', slug: 'modules/e5-facial-expression-animation', deck: 'e5-facial-expression-animation' } ],
    ai: 'GNM video-to-face (68 Android XR values), voice-to-face', realtime: 'Baked clips and root motion; morph targets in GLB' },
  { week: 12, start: '2027-04-05',
    sessions: [ { code: 'E4', title: 'AI Motion & Retargeting', slug: 'modules/e4-ai-motion-retargeting', deck: 'e4-ai-motion-retargeting' }, { code: 'F2', title: 'Camera & Shot Language', slug: 'modules/f2-camera-shot-language', deck: 'f2-camera-shot-language' } ],
    ai: 'Text-to-motion and video-to-motion, cleanup; AI video previs', realtime: 'Retargeted clips in engines; camera rules in XR',
    due: 'Assignment 4: Run and jump' },
  { week: 13, start: '2027-04-12',
    sessions: [ { code: 'F3', title: 'Cloth, Dynamic Effects & Gaussian Splats', slug: 'modules/f3-dynamic-effects', deck: 'f3-dynamic-effects' }, { code: 'R3', title: 'AI-to-Real-Time Studio', slug: 'modules/r3-ai-to-real-time-studio', deck: 'r3-ai-to-real-time-studio' } ],
    ai: 'Full open-model pipeline, made real-time ready', realtime: 'Baked vs runtime cloth; splats in engines; profiling lab', due: 'R-Lab: AI asset made real-time ready' },
  { week: 14, start: '2027-04-19',
    sessions: [ { code: 'PRJ2', title: 'Final Presentations (both days)' } ],
    due: 'Final presentation + live real-time demo' },
  { week: null, start: '2027-04-26', label: 'Finals week (Apr 27 to May 3): final exam and final project package', sessions: [],
    due: 'Asset pack, trailer, report' },
];
