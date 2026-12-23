# Thoshitha M — React Portfolio

A responsive personal portfolio built with React, Vite and plain CSS. The supplied portrait is included at `public/assets/thoshitha-profile.webp`.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Before publishing

- Add the actual resume PDF as `public/Thoshitha_M_Resume.pdf`. Both resume buttons already point to this path.
- Verify the B.Tech CGPA (currently shown as `7.9 (please verify before publishing)`).
- Confirm the education details and percentages.
- Replace each project GitHub placeholder (`github: "#"`) in `src/App.jsx` with a real public repository URL when available.
- Replace the certification placeholder actions with verified certificate URLs.
- Add the real HackerRank profile URL to `links.hackerrank` in `src/App.jsx`.
- Contact form validation is implemented. The form opens the visitor's email app using `mailto:`; it does not pretend to send messages through a backend. For direct website submissions, connect a real form service or backend.

## Build for deployment

```bash
npm run build
npm run preview
```

Deploy the generated `dist` folder to a static host such as Netlify, Vercel or GitHub Pages.
