# MYCELIUM

## Evidence-Centered Digital Drug Intelligence Platform

> **Legal & Ethical Notice:**  
> **MYCELIUM is an investigative intelligence support platform. Analytical outputs represent evidence-supported leads and hypotheses, not automated determinations of identity, guilt, or criminal responsibility.**

---

## 1. Problem

Modern digital drug trafficking operations operate across fragmented layers of the internet—onion dark web marketplaces, encrypted messaging applications (Telegram, Signal), blockchain payment networks (Bitcoin UTXO clusters, Monero), and seized physical hardware (smartphones, storage devices).

Law enforcement and intelligence analysts face critical operational bottlenecks:
1. **Evidence Fragmentation:** Critical digital traces are siloed across disconnected tools and proprietary OSINT scrapers.
2. **Premature Attribution Risk:** Superficially matching usernames or casual alias overlap frequently leads to false attributions without sufficient corroborating signals.
3. **Black-Box Algorithmic Leads:** Automated scoring engines present conclusions without traceable evidentiary citations or alternative counter-hypotheses.
4. **Courtroom Admissibility Gaps:** Lack of cryptographic provenance (Merkle hashing) and unexplainable heuristic outputs jeopardize evidentiary integrity during judicial proceedings.

---

## 2. Solution

**MYCELIUM** transforms fragmented, multi-modal digital traces into structured, explainable, investigator-verifiable intelligence. 

Rather than functioning as a simplistic aggregator or wrapper around disparate tools, MYCELIUM provides a unified, evidence-centered intelligence operating system. Every lead, entity association, and hypothesis is grounded in verifiable digital exhibits, evaluated against competing explanations, and gated by evidence quality before investigator sign-off.

---

## 3. Core Innovations

1. **Evidence Sufficiency Gating (ESG):**  
   Evaluates multi-modal evidence quality across 6 diagnostic dimensions before allowing an association into hypothesis evaluation, outputting explicit `SUFFICIENT`, `PARTIAL`, or `INSUFFICIENT` verdicts. Data volume is strictly decoupled from evidence quality.

2. **Multi-Signal Entity Resolution (MSER):**  
   Four-quadrant entity correlation combining Direct Identifiers (PGP keys, phone numbers), Cryptographic Signals (wallet co-spends), Behavioral Patterns (listing timing, language fingerprints), and Temporal Overlaps into calibrated confidence scores.

3. **Analysis of Competing Hypotheses (ACH Engine):**  
   Rigorous cognitive debiasing methodology evaluating evidence consistency across competing hypotheses (Primary Vendor, Compromised Account, Shared Infrastructure, Innocent Third-Party), calculating diagnostic weights and flagging cognitive bias risks.

4. **Explainable 6-Question Investigative Lead Engine:**  
   Every lead is synthesized into the canonical schema (**WHO, WHAT, WHERE, WHEN, HOW, WHY**), backed by direct exhibit citations, explicit alternative interpretations, and a 7-factor transparent triage score (`HIGH`, `MODERATE`, `LOW`).

5. **Cryptographic Merkle Audit Trail & Provenance:**  
   Complete SHA-256 hash chaining of all exhibit ingestions, entity merges, and investigator verification actions, ensuring end-to-end chain of custody suitable for judicial submission.

6. **Interactive Spatial 3D Intelligence Workstation with 2D Fallback:**  
   Spatial Three.js canvas visualizing 10 node types and forensic edge relationships with depth-layered temporal z-indices, dynamic raycasting, flowing particle streams, and an automatic, high-fidelity SVG 2D topological fallback.

---

## 4. Architecture & Intelligence Flow

```
FRAGMENTED DIGITAL EVIDENCE (Tor Marketplaces, Telegram Channels, BTC Transactions, Seized Hardware)
                              │
                              ▼
                 MULTI-SOURCE NORMALIZATION
                              │
                              ▼
                  EVIDENCE SUFFICIENCY GATING
            [SUFFICIENT / PARTIAL / INSUFFICIENT]
                              │
                              ▼
                 MULTI-SIGNAL ENTITY RESOLUTION
    (Direct Identifiers + Cryptographic + Behavioral + Temporal)
                              │
                              ▼
                   KNOWLEDGE GRAPH ENGINE
         (10 Granular Node Types ⇄ 5 Forensic Edge Signal Types)
                              │
                              ▼
                 ANALYSIS OF COMPETING HYPOTHESES
                  (Heuer Matrix & Diagnostic Scores)
                              │
                              ▼
                 EXPLAINABLE LEAD ENGINE & TRIAGE
             (6-Question Schema + 7-Factor Prioritization)
                              │
                              ▼
            INVESTIGATOR-IN-THE-LOOP VERIFICATION
          (Sworn Affirmation · Merkle-Hashed Dossier)
```

---

## 5. Technology Stack

- **Framework:** Next.js 16 (App Router with Turbopack)
- **UI & State:** React 19, Vanilla CSS Design System, Lucide Icons, Zustand 5
- **3D Visualization:** Pure Native Three.js with WebGL context recovery and SVG topological fallback
- **Language:** TypeScript 5 (Strict mode)
- **Deployment Target:** Vercel (Edge-optimized, zero-config serverless deployment)

---

## 6. Local Setup & Development

### Quick Start
```bash
# 1. Navigate to the project directory
cd mycelium

# 2. Install dependencies
npm install

# 3. Copy environment template
cp .env.example .env.local

# 4. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 7. Build Verification

To verify production compilation locally:

```bash
npm run build
```

Expected output:
```
▲ Next.js 16.3.2 (Turbopack)
✓ Compiled successfully
✓ Finished TypeScript (0 errors)
✓ Generating static pages (4/4)
Route (app)
┌ ○ /
└ ○ /_not-found
```

---

## 8. Vercel Deployment

For step-by-step instructions on deploying MYCELIUM to Vercel via GitHub or the Vercel CLI, see **[`DEPLOYMENT.md`](./DEPLOYMENT.md)**.
