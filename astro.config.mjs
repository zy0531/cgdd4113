// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Public site for CGDD 4113 (3D Modeling & Animation), Kennesaw State University.
// Hosted on GitHub Pages under the zy0531 account. Change `base` if the repo name changes.
export default defineConfig({
  site: 'https://zy0531.github.io',
  redirects: {
    '/modules/r2-export-check-lab': '/cgdd4113/modules/r1-real-time-assets/#part-3--export--check-lab',
    '/modules/f1-cloth-simulation': '/cgdd4113/modules/f1-cloth-effects-splats/',
    '/modules/f3-dynamic-effects': '/cgdd4113/modules/f1-cloth-effects-splats/',
  },
  base: '/cgdd4113',
  integrations: [
    starlight({
      title: 'CGDD 4113 · 3D Modeling & Animation',
      description:
        'Kennesaw State University course on 3D modeling and animation with Blender, open AI models, and real-time assets for games, simulation, and XR.',
      customCss: ['./src/styles/ksu.css'],
      head: [{ tag: 'script', attrs: { src: '/cgdd4113/release-admin.js', defer: true } }],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/zy0531/cgdd4113' }],
      lastUpdated: true,
      sidebar: [
        { label: 'Start here', items: [
          { label: 'Home', link: '/' },
          { label: 'Syllabus', slug: 'syllabus' },
          { label: 'Schedule', slug: 'schedule' },
          { label: 'Final Project', slug: 'project' },
          { label: 'Showcase', slug: 'showcase' },
        ] },
        { label: 'Modules', items: [
          { label: 'All modules', slug: 'modules' },
          { label: 'A · Foundations', items: [
            { label: 'A1 Intro to 3D Modeling & Animation', slug: 'modules/a1-intro' },
            { label: 'A2 Blender Basics', slug: 'modules/a2-blender-basics' },
          ] },
          { label: 'R · Real-Time', items: [
            { label: 'R1 Real-Time Assets', slug: 'modules/r1-real-time-assets' },
            { label: 'R3 AI-to-Real-Time Studio', slug: 'modules/r3-ai-to-real-time-studio' },
            { label: 'R4 Deploy to Devices & Playtest', slug: 'modules/r4-deploy-playtest' },
          ] },
          { label: 'B · Modeling', items: [
            { label: 'B1 Polygon Modeling', slug: 'modules/b1-polygon-modeling' },
            { label: 'B2 Guidelines & Topology', slug: 'modules/b2-modeling-guidelines-topology' },
            { label: 'B3 Retopology', slug: 'modules/b3-retopology' },
            { label: 'B4 Curves & NURBS', slug: 'modules/b4-curves-nurbs' },
            { label: 'B5 Organic Character Modeling', slug: 'modules/b5-organic-character-modeling' },
          ] },
          { label: 'C · Look Development', items: [
            { label: 'C1 Lighting & Materials', slug: 'modules/c1-lighting-materials' },
            { label: 'C2 PBR Texture Maps', slug: 'modules/c2-pbr-texture-maps' },
            { label: 'C3 UV Unwrapping', slug: 'modules/c3-uv-unwrapping' },
            { label: 'C4 Texture Painting & Baking', slug: 'modules/c4-texture-painting-baking' },
          ] },
          { label: 'D · Animation', items: [
            { label: 'D1 Keyframes & Graph Editor', slug: 'modules/d1-keyframes-graph-editor' },
            { label: 'D2 Principles & Bouncing Ball', slug: 'modules/d2-animation-principles-bouncing-ball' },
          ] },
          { label: 'E · Character', items: [
            { label: 'E1 Rigging & Skinning', slug: 'modules/e1-rigging-skinning' },
            { label: 'E2 IK & Controls', slug: 'modules/e2-inverse-kinematics' },
            { label: 'E3 Character Animation & Export', slug: 'modules/e3-character-animation-export' },
            { label: 'E4 AI Motion & Retargeting', slug: 'modules/e4-ai-motion-retargeting' },
            { label: 'E5 Facial Expression Animation', slug: 'modules/e5-facial-expression-animation' },
          ] },
          { label: 'F · Effects & Camera', items: [
            { label: 'F1 Cloth, Effects & Splats', slug: 'modules/f1-cloth-effects-splats' },
            { label: 'F2 Camera & Shot Language', slug: 'modules/f2-camera-shot-language' },
          ] },
        ] },
        { label: 'Resources', items: [{ autogenerate: { directory: 'resources' } }] },
      ],
    }),
  ],
});
