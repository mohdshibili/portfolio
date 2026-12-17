# Mohammed Shibily M · portfolio

React + TypeScript + Vite, with Lenis smooth scrolling. No 3D or animation libraries.

- `npm install`, then `npm run dev` to work locally, and `npm run build` to produce `dist/` for any static host (Vercel, Netlify, GitHub Pages).
- All text lives in `src/data.ts`. The dark tile theme and the phone trims are in `src/overrides.css`, which loads last.

## Hero portrait

The ASCII portrait is drawn from `public/portrait.webp`, a background-removed photo. To use a new photo:

```
node scripts/make-portrait.mjs source/your-photo.jpg source/portrait.png
node scripts/to-webp.mjs source/portrait.png public/portrait.webp 768
```

Source photos live in `source/` so they are not deployed.

## Performance checks

Build, then serve the build with `npx vite preview` (port 4173), and run:

- `node scripts/perf-check.mjs http://localhost:4173/ 1440 900` for bytes, FCP/LCP, CLS, idle CPU and scroll frames
- `node scripts/long-frames.mjs http://localhost:4173/` for slow frames while scrolling
