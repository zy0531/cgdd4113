# CGDD 4113 · 3D Modeling & Animation

Public course site for CGDD 4113 at Kennesaw State University (Spring 2027).
It teaches Blender, uses open AI models as production steps, and prepares assets for real-time engines and XR.

Live site: https://zy0531.github.io/cgdd4113/

## Local development

Needs Node 22.23+ (Node 24 recommended).

```bash
npm install
npm run dev      # http://localhost:4321/cgdd4113/
npm run build    # static site in dist/
```

`npm run build` first copies lecture decks from `../Spring 2027/` into `public/slides/` when that folder exists.
On GitHub the committed copies in `public/slides/` are used.

Deployment runs from `.github/workflows/deploy.yml` on every push to `main`.
