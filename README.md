# DDD – Don't Diddle December 2026
**31 DAYS. ZERO EXCUSES. ONE VERY LONG DECEMBER.**

Static app (HTML/CSS/vanilla JS). No build, no backend. Progress is saved in your browser's LocalStorage.

## Run locally
Open `index.html` in a browser (or `npx serve .`).

## Deploy to Netlify
1. Go to app.netlify.com/drop.
2. Drag the `ddd-tracker` folder onto the page. Done.
(Or: New site from Git → no build command, publish directory `.`)

## Deploy to GitHub Pages
1. Create a repo and push the contents of `ddd-tracker/` to the `main` branch.
2. Repo → Settings → Pages → Source: "Deploy from a branch" → `main` / `(root)` → Save.
3. Your site appears at `https://<user>.github.io/<repo>/`.

## Deploy to Vercel
`npx vercel` in this folder, or import the repo (Framework: Other, no build command).

## Notes
- XP is awarded once per reward key, so editing a day never farms XP.
- Before Dec 1 it shows a countdown to the start; during December the live day; after Dec 31 the final results.
