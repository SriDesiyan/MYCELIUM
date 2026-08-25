# MYCELIUM — Vercel Deployment Guide

This guide details the exact steps to deploy **MYCELIUM — Evidence-Centered Digital Drug Intelligence Platform** to Vercel for production hosting.

---

## Deployment Architecture Overview

MYCELIUM is built natively on **Next.js 16 (App Router)** and TypeScript. It has **zero runtime dependencies on external Python servers, local filesystems, or proprietary databases**. All intelligence algorithms, graph models, and demonstration cases execute client-side and serverless-side with complete SSR safety and WebGL context fallbacks.

---

## Method 1: Deploy via GitHub (Recommended)

### Step 1: Push Repository to GitHub

Ensure your project is committed to a GitHub repository:

```bash
# If deploying just the mycelium application folder as repo root:
cd mycelium
git init
git add .
git commit -m "feat: MYCELIUM production-ready release"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/mycelium.git
git push -u origin main
```

> **Note on Monorepo / Parent Folder:**  
> If you push the entire parent directory containing `mycelium/` as a subfolder, simply set the **Root Directory** to `mycelium` in the Vercel project settings (see Step 2 below).

---

### Step 2: Import Project in Vercel

1. Log in to your [Vercel Dashboard](https://vercel.com).
2. Click **"Add New..."** → **"Project"**.
3. Select your GitHub repository (`mycelium`).
4. In the **Configure Project** screen:
   - **Framework Preset:** `Next.js` (automatically detected).
   - **Root Directory:** `./` (or `mycelium` if deploying from the parent monorepo).
   - **Build Command:** `npm run build` (or `next build`).
   - **Output Directory:** `.next` (default).
   - **Install Command:** `npm install`.

---

### Step 3: Configure Environment Variables

Under the **Environment Variables** section, add the following variables (matching `.env.example`):

| Variable Name | Recommended Value | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_NAME` | `MYCELIUM` | Application branding name |
| `NEXT_PUBLIC_APP_ENV` | `production` | Deployment environment identifier |
| `NEXT_PUBLIC_ENABLE_3D` | `true` | Enables 3D WebGL Living Constellation |
| `NEXT_PUBLIC_DEMO_MODE` | `true` | Enables self-contained demonstration datasets |

*Note: No secret keys or database credentials are required.*

---

### Step 4: Deploy

1. Click **"Deploy"**.
2. Vercel will initiate the build pipeline:
   - Install dependencies (`npm install`)
   - Compile Next.js pages and optimize assets
   - Execute TypeScript type-checking
   - Generate static routes (`/`, `/_not-found`)
3. Upon completion (~45–60 seconds), your live production URL (e.g. `https://mycelium-intelligence.vercel.app`) will be active.

---

## Method 2: Deploy via Vercel CLI

If you prefer deploying directly from your terminal:

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Log in to Vercel
```bash
vercel login
```

### Step 3: Run Deployment from `mycelium/`
```bash
cd mycelium
vercel
```

Follow the interactive prompts:
- **Set up and deploy?** `Y`
- **Which scope do you want to deploy to?** `<Your Account>`
- **Link to existing project?** `N`
- **What's your project's name?** `mycelium`
- **In which directory is your code located?** `./`

### Step 4: Deploy to Production
```bash
vercel --prod
```

---

## Performance & Fallback Validations on Vercel

When hosted on Vercel:
1. **Three.js WebGL Constellation:**
   - Client-side only rendering (`ssr: false` dynamic import).
   - If WebGL hardware acceleration is absent (e.g. headless browsers or low-tier mobile GPUs), the platform **automatically renders the 2D Topological SVG Canvas** without error.
2. **Lazy-Loaded Route Modules:**
   - All 12 intelligence modules (`GuidedInvestigation12Step`, `KnowledgeGraph`, `ACH Hypotheses`, `Leads`, etc.) are code-split using Next.js `dynamic()` imports to minimize initial bundle size and achieve sub-second Time to Interactive (TTI).
3. **Responsive UI:**
   - The desktop tri-pane command layout adapts gracefully across viewport sizes with collapsible left navigation and right inspector drawer.

---

## Post-Deployment Smoke Test Checklist

After deployment, perform this 60-second verification on your live URL:

1. [ ] **Command Center:** Load the homepage; verify KPI counters and active case banner (`Case #CH-DRG-2026-00841`).
2. [ ] **3D Constellation / 2D Switcher:** Observe the Living Constellation canvas. Click "Switch to 2D Schematic" to verify instant SVG topological rendering.
3. [ ] **Guided Pipeline:** Navigate to **"Guided Pipeline"** in the sidebar. Step through the 12-stage investigative journey (Stages 1 through 12).
4. [ ] **Hypothesis Engine:** Open **"ACH Hypotheses"**; verify the Heuer consistency matrix and diagnostic score calculations.
5. [ ] **Lead Prioritization:** Open **"Lead Prioritization"**; click **"Confirm Lead"** and confirm audit trail notification logging.
6. [ ] **Right Context Inspector:** Click the **"Inspector"** toggle in the top bar to verify the slide-over metadata drawer.
