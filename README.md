# personal-site

Personal site: AI / LLMs first, plus SWE and hardware, with a second door for AI agents.

- **Stack:** React 19 + Vite, Tailwind CSS v4, three.js via react-three-fiber and drei
- **Hosting:** Vercel; every push to `main` deploys

## Run locally

```bash
npm install
npm run dev
```

## Where things live

| What | Where |
| --- | --- |
| All human-facing content (placeholders in brackets) | `src/content.js` and the pages in `src/pages/` |
| 3D floating platforms and chips | `src/components/Scene3D.jsx` |
| Plain-text resumes for agents | `public/resumes/{ai,swe,hardware}.txt` → served at `/api/resume/{track}.txt` |
| Site data for agents | `public/data/site.json` → `/api/site.json`, plus `public/llms.txt` |
| Fit-check endpoint | `api/fit.js` → `POST /api/fit` |
| Rewrites | `vercel.json` (mirrored for local dev in `vite.config.js`) |

Design doc: https://claude.ai/artifact/HvYH96zFJbxsGUDTfQRnsr
