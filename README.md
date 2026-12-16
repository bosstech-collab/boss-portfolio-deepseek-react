# BOSS — Abdur Rehman Portfolio (React)

Proper multi-file React.js project, built from all existing portfolio files:
DeepSeek build, Infinall cinematic multi-file project (style.css, hero3d.js,
game.js, motion.js, project.js) and the Infinall v1 portfolio.

Dark cinematic VIP: ink black `#050505`, metallic gold `#D4AF37`,
champagne `#F2D58A`, Three.js gold torus knot + particles, film grain,
loader, Neon Reflex game. Real content only — SEO counters
8991 / 757928 / 50 / 254 / 5, 8 services, 4 process steps, 12 tools,
GAMER X8 (@gamerx8034-s2w), Boss-md / YASIYA-MD, Barak Software Gujrat.

## Run it

```bash
npm install
npm run dev      # local dev server (Vite prints the URL)
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Structure

- `index.html` — root page, meta/share tags, skip-to-content link
- `src/main.jsx` — React entry
- `src/App.jsx` — loader, nav (responsive), page assembly
- `src/data.js` — all real content (stats, services, tools, shorts)
- `src/components/Hero.jsx` — 3D hero canvas
- `src/components/SeoResults.jsx` — one-shot counters
- `src/components/NeonReflex.jsx` — playable 10s reaction game
- `src/components/Sections.jsx` — About, Services, Process, Tools,
  Development, Gaming, Contact (front-end demo), Footer
- `src/hero3d.js` — Three.js torus knot + particles, cleanup on unmount
- `src/styles.css` — dark cinematic VIP styles, blink-safe, reduced-motion
