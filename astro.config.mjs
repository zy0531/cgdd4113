// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Public site for CGDD 4113 (3D Modeling & Animation), Kennesaw State University.
// Hosted on GitHub Pages under the zy0531 account. Change `base` if the repo name changes.
export default defineConfig({
  site: 'https://zy0531.github.io',
  base: '/cgdd4113',
  integrations: [
    starlight({
      title: 'CGDD 4113 · 3D Modeling & Animation',
      description:
        'Kennesaw State University course on 3D modeling and animation with Blender, open AI models, and real-time assets for games, simulation, and XR.',
      customCss: ['./src/styles/ksu.css'],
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
            { label: 'R2 Export & Check Lab', slug: 'modules/r2-export-check-lab' },
          ] },
          { label: 'B · Modeling', items: [
            { label: 'B1 Polygon Modeling', slug: 'modules/b1-polygon-modeling' },
            { label: 'B2 Guidelines & Topology', slug: 'modules/b2-modeling-guidelines-topology' },
            { label: 'B3 Retopology', slug: 'modules/b3-retopology' },
            { label: 'B4 Curves & NURBS', slug: 'modules/b4-curves-nurbs' },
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
        ] },
        { label: 'Resources', items: [{ autogenerate: { directory: 'resources' } }] },
      ],
    }),
  ],
});
