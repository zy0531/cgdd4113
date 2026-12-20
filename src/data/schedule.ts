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
    sessions: [ { code: 'A1', title: 'Intro to 3D Modeling & Animation', slug: 'modules/a1-intro', deck: 'a1-intro' }, { code: 'A2', title: 'Blender Basics', slug: 'modules/a2-blender-basics', deck: 'a2-blender-basics' } ],
    ai: 'AI policy, AI use log, open-model licensing', realtime: 'Offline render vs real-time frame time',
    due: 'Kick-off survey, syllabus quiz' },
  { week: 2, start: '2027-01-18',
    sessions: [ { code: 'R1', title: 'Real-Time Assets: Formats & LOD', slug: 'modules/r1-real-time-assets', deck: 'r1-real-time-assets' }, { code: 'R2', title: 'Export & Check Lab', slug: 'modules/r2-export-check-lab', deck: 'r2-export-check-lab' } ],
    ai: 'Audit an AI-generated mesh', realtime: 'Export GLB, view it on the web, build an LOD chain',
    due: 'R2 lab: room as GLB with LODs. Project teams and idea' },
  { week: 3, start: '2027-01-25',
    sessions: [ { code: 'B1', title: 'Polygon Modeling', slug: 'modules/b1-polygon-modeling', deck: 'b1-polygon-modeling' }, { code: 'PRJ1', title: 'Project Proposal Pitches' } ],
    ai: 'Concept and reference images (FLUX.2 klein)', realtime: 'Target devices for your project',
    due: 'Proposal deck and asset list' },
  { week: 4, start: '2027-02-01',
    sessions: [ { code: 'B2', title: 'Modeling Guidelines & Topology', slug: 'modules/b2-modeling-guidelines-topology', deck: 'b2-modeling-guidelines-topology' }, { code: 'B3', title: 'Retopology', slug: 'modules/b3-retopology', deck: 'b3-retopology' } ],
    ai: 'Image-to-3D (TRELLIS.2, Hunyuan3D), then retopologize', realtime: 'Triangle counts and clean topology' },
  { week: 5, start: '2027-02-08',
    sessions: [ { code: 'C1', title: 'Lighting & Materials', slug: 'modules/c1-lighting-materials', deck: 'c1-lighting-materials' }, { code: 'C2', title: 'PBR Texture Maps', slug: 'modules/c2-pbr-texture-maps', deck: 'c2-pbr-texture-maps' } ],
    ai: 'AI PBR textures vs scanned maps', realtime: 'PBR that survives glTF export',
    due: 'Assignment 1: Project Prop' },
  { week: 6, start: '2027-02-15',
    sessions: [ { code: 'C3', title: 'UV Unwrapping', slug: 'modules/c3-uv-unwrapping', deck: 'c3-uv-unwrapping' }, { code: 'C4', title: 'Texture Painting & Baking', slug: 'modules/c4-texture-painting-baking', deck: 'c4-texture-painting-baking' } ],
    ai: 'AI texturing on student UVs', realtime: 'Texel density, texture memory, normal baking' },
  { week: 7, start: '2027-02-22',
    sessions: [ { code: 'B5', title: 'Organic Character Modeling', slug: 'modules/b5-organic-character-modeling', deck: 'b5-organic-character-modeling' }, { code: 'PRJ2', title: 'Midterm Showcase (gallery walk)' } ],
    ai: 'AI character vs hand base mesh', realtime: 'Deformation topology',
    due: 'Assignment 2: Textured Asset. Midterm Showcase' },
  { week: null, start: '2027-03-01', label: 'Spring Break (no classes)', sessions: [] },
  { week: 8, start: '2027-03-08',
    sessions: [ { code: 'D1', title: 'Keyframes & Graph Editor', slug: 'modules/d1-keyframes-graph-editor', deck: 'd1-keyframes-graph-editor' }, { code: 'D2', title: 'Animation Principles & Bouncing Ball', slug: 'modules/d2-animation-principles-bouncing-ball', deck: 'd2-animation-principles-bouncing-ball' } ],
    ai: 'LLM-written Blender Python for keys; AI motion references', realtime: 'Clips, loops, and frame rates in engines' },
  { week: 9, start: '2027-03-15',
    sessions: [ { code: 'E1', title: 'Rigging & Skinning', slug: 'modules/e1-rigging-skinning', deck: 'e1-rigging-skinning' }, { code: 'E2', title: 'Inverse Kinematics & Controls', slug: 'modules/e2-inverse-kinematics', deck: 'e2-inverse-kinematics-controls' } ],
    ai: 'UniRig auto-rig vs Rigify', realtime: 'Bone count, influences per vertex',
    due: 'Assignment 3: Motion' },
  { week: 10, start: '2027-03-22',
    sessions: [ { code: 'E3', title: 'Character Animation & Export', slug: 'modules/e3-character-animation-export', deck: 'e3-character-animation-export' }, { code: 'E4', title: 'AI Motion & Retargeting', slug: 'modules/e4-ai-motion-retargeting', deck: 'e4-ai-motion-retargeting' } ],
    ai: 'Text-to-motion and video-to-motion, cleanup', realtime: 'Baked clips, root motion, retargeted clips in engines' },
  { week: 11, start: '2027-03-29',
    sessions: [ { code: 'R4', title: 'Deploy to Devices & Playtest', slug: 'modules/r4-deploy-playtest', deck: 'r4-deploy-playtest' }, { code: 'LAB', title: 'Device Lab: Steam Deck, tablets, web', slug: 'modules/modules/r4-deploy-playtest' } ],
    ai: 'AI asset fixes from R3 (self-study) before deploying', realtime: 'Build targets, input mapping, frame time on the device',
    due: 'Assignment 4: Character in Motion. Device log' },
  { week: 12, start: '2027-04-05',
    sessions: [ { code: 'PT1', title: 'Playtest Day 1 (half the teams host)', slug: 'modules/modules/r4-deploy-playtest' }, { code: 'PT2', title: 'Playtest Day 2 (swap)', slug: 'modules/modules/r4-deploy-playtest' } ], realtime: 'Playable build on one or two devices',
    due: 'Playable build. Feedback forms. C-Day abstract and poster draft' },
  { week: 13, start: '2027-04-12',
    sessions: [ { code: 'F2', title: 'Camera & Shot Language', slug: 'modules/f2-camera-shot-language', deck: 'f2-camera-shot-language' }, { code: 'E5', title: 'Facial Expression Animation', slug: 'modules/e5-facial-expression-animation', deck: 'e5-facial-expression-animation' } ],
    ai: 'AI video previs; GNM video-to-face', realtime: 'Morph targets in GLB',
    due: 'Revision plan. Register for C-Day if the deadline falls here' },
  { week: 14, start: '2027-04-19',
    sessions: [ { code: 'PRJ3', title: 'Studio: trailer and poster critique' }, { code: 'PRJ4', title: 'Final Showcase: poster, playable build, trailer' } ],
    due: 'Poster, playable build, trailer. C-Day is likely this week' },
  { week: null, start: '2027-04-26', label: 'Finals week (Apr 27 to May 3): final exam', sessions: [],
    due: 'Final exam. Final package: build, GLBs, trailer, poster PDF, AI use log, report' },
];

// Self-study lessons: full pages and slides, not taught in class.
export const selfStudy: Session[] = [
  { code: 'B4', title: 'Curves & NURBS', slug: 'modules/b4-curves-nurbs', deck: 'b4-curves-nurbs' },
  { code: 'F1', title: 'Cloth Simulation', slug: 'modules/f1-cloth-simulation', deck: 'f1-cloth-simulation' },
  { code: 'F3', title: 'Cloth, Dynamic Effects & Gaussian Splats', slug: 'modules/f3-dynamic-effects', deck: 'f3-dynamic-effects' },
  { code: 'R3', title: 'AI-to-Real-Time Studio', slug: 'modules/r3-ai-to-real-time-studio', deck: 'r3-ai-to-real-time-studio' },
];
