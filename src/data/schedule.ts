// Spring 2027 schedule. Dates from the KSU Registrar Spring 2027 calendar
// (classes Jan 11 to Apr 26, spring break Mar 1 to 7, finals Apr 27 to May 3).
// Meeting days assumed Tue/Thu like Fall 2026. Confirm when the section is posted.

export interface Session {
  code: string;      // module code, e.g. "A1"
  title: string;
  slug?: string;     // lesson page under /modules/, when published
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
      { code: 'A1', title: 'Intro to 3D Modeling & Animation', slug: 'modules/a1-intro' },
      { code: 'A2', title: 'Blender Basics', slug: 'modules/a2-blender-basics' },
    ],
    ai: 'AI policy, AI use log, open-model licensing',
    realtime: 'Offline render vs real-time frame budget',
    due: 'Kick-off survey, syllabus quiz, A2 practice' },
  { week: 2, start: '2027-01-18',
    sessions: [ { code: 'B1', title: 'Polygon Modeling' }, { code: 'B2', title: 'Modeling Guidelines & Topology' } ],
    ai: 'Concept and reference images (FLUX.2 klein)', realtime: 'Triangle counts and the Statistics overlay' },
  { week: 3, start: '2027-01-25',
    sessions: [ { code: 'B3', title: 'Retopology' }, { code: 'B4', title: 'Curves & NURBS' } ],
    ai: 'Image-to-3D (TRELLIS.2, Hunyuan3D), then retopologize', realtime: 'Retopology to a triangle budget',
    due: 'Assignment 1: Hard-surface model' },
  { week: 4, start: '2027-02-01',
    sessions: [ { code: 'C1', title: 'Lighting & Materials' }, { code: 'C2', title: 'PBR Texture Maps' } ],
    ai: 'AI PBR textures vs scanned maps', realtime: 'PBR that survives glTF export', due: 'Team sign-up' },
  { week: 5, start: '2027-02-08',
    sessions: [ { code: 'C3', title: 'UV Unwrapping' }, { code: 'C4', title: 'Texture Painting & Baking' } ],
    ai: 'AI texturing on student UVs', realtime: 'Texel density, texture memory, normal baking',
    due: 'Assignment 2: Still-life scene' },
  { week: 6, start: '2027-02-15',
    sessions: [ { code: 'MID', title: 'Midterm Exam' }, { code: 'PRJ0', title: 'Proposal Workshop' } ],
    ai: 'AI concept art and storyboards', realtime: 'Choose a target platform and budget' },
  { week: 7, start: '2027-02-22',
    sessions: [ { code: 'PRJ1', title: 'Proposal Presentations (both days)' } ],
    realtime: 'Asset list with budgets', due: 'Proposal, storyboard, asset budget sheet' },
  { week: null, start: '2027-03-01', label: 'Spring Break (no classes)', sessions: [] },
  { week: 8, start: '2027-03-08',
    sessions: [ { code: 'D1', title: 'Keyframe Animation' }, { code: 'D2', title: 'Graph Editor & Ball Rig' } ],
    ai: 'LLM-written Blender Python for keys', realtime: 'Animation clips and frame rates in engines' },
  { week: 9, start: '2027-03-15',
    sessions: [ { code: 'D3', title: 'Animation Principles' }, { code: 'D4', title: 'Organic Character Modeling' } ],
    ai: 'AI character vs hand base mesh', realtime: 'Deformation topology for runtime skinning',
    due: 'Assignment 3: Bouncing balls' },
  { week: 10, start: '2027-03-22',
    sessions: [ { code: 'E1', title: 'Rigging & Skinning' }, { code: 'E2', title: 'Inverse Kinematics' } ],
    ai: 'UniRig auto-rig vs Rigify', realtime: 'Bone count, influences per vertex',
    due: 'Assignment 4: Run and jump' },
  { week: 11, start: '2027-03-29',
    sessions: [ { code: 'E3', title: 'Character Animation & Export' }, { code: 'F1', title: 'Cloth Simulation' } ],
    ai: 'Text-to-motion and video-to-motion, cleanup', realtime: 'Baked clips, root motion, glTF/FBX export' },
  { week: 12, start: '2027-04-05',
    sessions: [ { code: 'F2', title: 'Camera & Shot Language' }, { code: 'F3', title: 'Dynamics & Gaussian Splats' } ],
    ai: 'AI video previs; splat capture', realtime: 'Baked sims vs runtime physics; splats in engines' },
  { week: 13, start: '2027-04-12',
    sessions: [ { code: 'R1', title: 'Real-Time Asset Pipeline' }, { code: 'R2', title: 'AI-to-Game-Ready Studio' } ],
    ai: 'Full open-model pipeline', realtime: 'Profiling lab', due: 'R-Lab: game-ready AI asset' },
  { week: 14, start: '2027-04-19',
    sessions: [ { code: 'PRJ2', title: 'Final Presentations (both days)' } ],
    due: 'Trailer + live real-time demo' },
  { week: null, start: '2027-04-26', label: 'Finals week (Apr 27 to May 3): final exam and final project package', sessions: [],
    due: 'Asset pack, trailer, report' },
];
