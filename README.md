# Cofftea — B2B Distribution & Sales Management AI System (Demo)

An interactive, bilingual (English ⇄ العربية) demo of Cofftea's B2B Distribution & Sales
Management AI System, built for leadership review. White + green theme, full right-to-left
support in Arabic, and ten working modules: Dashboard, Distributors (master data),
Inventory & OOS, Sell-out & Trends, Open Orders, Predictive & Forecast, Credit & Finance,
WhatsApp Intake, AI Copilot, and AI Cost & Tokens.

> All data in this demo is **illustrative** and generated for envisioning only.

---

## 1. Run it locally (optional)

You need **Node.js 18 or newer** (https://nodejs.org).

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173). Use the **EN / عربي** toggle
at the top-right to flip the whole interface.

To make a production build:

```bash
npm run build      # outputs to /dist
npm run preview    # serve the production build locally
```

---

## 2. Publish for the Cofftea team (GitHub + Vercel)

This is the recommended way to give leadership a permanent shareable link. No coding needed.

### Step A — Put the code on GitHub
1. Create a free account at https://github.com and a **new empty repository**
   (e.g. `cofftea-b2b-ai-demo`). Do **not** add a README from GitHub — this project has one.
2. Upload this project:
   - **Easiest (browser):** on the new repo page, click **"uploading an existing file"**,
     then drag in everything from this folder **except** `node_modules` and `dist`.
   - **Or via Git (terminal):**
     ```bash
     git init
     git add .
     git commit -m "Cofftea B2B AI demo"
     git branch -M main
     git remote add origin https://github.com/<your-username>/cofftea-b2b-ai-demo.git
     git push -u origin main
     ```

### Step B — Deploy on Vercel
1. Go to https://vercel.com and sign in **with GitHub** (free Hobby plan is fine).
2. Click **Add New… → Project**, then **Import** your `cofftea-b2b-ai-demo` repo.
3. Vercel auto-detects Vite. Leave the defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. In ~1 minute you get a live link like
   `https://cofftea-b2b-ai-demo.vercel.app` — share that with the Cofftea team.

Every time you push a change to GitHub, Vercel redeploys automatically.

### Alternative — Vercel CLI (for developers)
```bash
npm i -g vercel
vercel          # follow the prompts (first run links the project)
vercel --prod   # publish to the production URL
```

---

## 3. Custom domain (optional)
In the Vercel project → **Settings → Domains**, add a subdomain such as
`demo.cofftea.com` and follow the DNS instructions.

---

## Project structure
```
.
├── index.html          # app entry HTML
├── package.json        # dependencies + scripts
├── vite.config.js      # Vite + React config
└── src/
    ├── main.jsx        # React bootstrap
    ├── index.css       # minimal global reset
    └── App.jsx         # the full application (all modules + data)
```

## Notes
- Fonts (Plus Jakarta Sans, IBM Plex Sans Arabic) load from Google Fonts at runtime.
- Charts use **recharts**. Everything else is plain React with inline styles — no backend.
- To swap in real data, edit the `SKUS` and `DISTRIBUTORS` arrays near the top of `src/App.jsx`.
