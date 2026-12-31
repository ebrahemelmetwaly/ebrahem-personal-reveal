# Ebrahem Elmetwaly — Navy & Gold Portfolio (React.js)

React.js version of the deep-navy and gold interactive portfolio: a canvas brush reveal
hero followed by Projects, Services, Process, About, Skills, Journey, and
Contact sections.

## Run locally

On Windows, from this folder:

```bat
npm.cmd install
npm.cmd run dev
```

Then open the local address Vite prints (usually `http://localhost:5173`).

## Build

```bat
npm.cmd run build
npm.cmd run preview
```

The production build is written to `dist/`. The base path is `./`, so the
build also works from a subfolder such as GitHub Pages.

## Structure

- `src/App.jsx` — page composition and section order
- `src/components/` — Navbar, Hero, section components, Footer, Reveal
- `src/data/portfolioData.js` — profile, projects, skills, and section content
- `src/styles.css` — deep-navy and gold design system and responsive layout
- `src/assets/` — portrait layers and project artwork imported by Vite

## Technical notes

- The hero uses two aligned portrait layers on a canvas. Moving the pointer
  paints a short-lived organic brush mask that reveals the colour portrait;
  touch devices auto-wander when idle.
- All canvas listeners, the resize observer, the media-query listener, and the
  animation frame are cleaned up when the Hero unmounts.
- Scroll reveal uses `IntersectionObserver` with cleanup and respects
  `prefers-reduced-motion` in CSS.
- The contact form does not pretend to send email: it copies a prepared
  message to the clipboard so it can be pasted into LinkedIn.
- Images are imported from `src/assets`; Vite inlines these small images in
  the build, which also allows a standalone single-file preview.
- No environment variables or secrets are required.
