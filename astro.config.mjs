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
        ] },
        { label: 'Resources', items: [{ autogenerate: { directory: 'resources' } }] },
      ],
    }),
  ],
});
