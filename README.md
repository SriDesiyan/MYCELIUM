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

6. **Interactive 3D Living Evidence Constellation with 2D Fallback:**  
   Spatial WebGL network canvas visualizing 9 node types and 9 forensic edge relationships with depth-layered temporal z-indices, dynamic raycasting, and an automatic, high-fidelity SVG 2D topological fallback for headless, low-power, or serverless environments.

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
         (9 Granular Node Types ⇄ 9 Forensic Edge Types)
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

## 5. Key Features & Navigation Modules

| Module | Navigation Key | Core Capabilities |
| :--- | :--- | :--- |
| **Command Center** | `command-center` | Active case telemetry, live KPI monitors, 3D/2D living constellation, and instant sufficiency gate status. |
| **Guided Pipeline** | `guided-investigation` | 12-step end-to-end guided investigative demo (Operation Synthetic Cobweb) with sworn dossier export. |
| **Knowledge Graph** | `graph` | Multi-relational canvas supporting 9 canonical node types and 9 forensic edge relationships with inspector drawer. |
| **Entity Resolution** | `entities` | Multi-signal entity correlation, alias comparison, duplicate detection, and confidence scoring. |
| **Evidence Exhibits** | `evidence` | Ingested multi-modal exhibits, cryptographic hashes, MIME types, and sufficiency evaluations. |
| **Temporal Analysis** | `temporal` | Timeline analysis, active interval overlap, diurnal activity profiling, and synchronized operation detection. |
| **Blockchain Trace** | `blockchain` | Bitcoin UTXO co-spend analysis, peeling chains, deposit clusters, and fiat off-ramp tracing. |
| **Dark Web Intel** | `darkweb` | Tor onion metadata extraction, PGP key cross-referencing, vendor listing history, and mirror analysis. |
| **ACH Hypotheses** | `hypotheses` | Interactive Heuer ACH matrix, inconsistency ratings, diagnostic score weighting, and bias indicators. |
| **Lead Prioritization** | `leads` | 7-factor explainable scoring, 6-question summary cards, and investigator confirmation state machine. |
| **Case File Dossier** | `cases` | Court-ready intelligence package generation, chain-of-custody logs, and executive briefing export. |
| **Merkle Audit Trail** | `provenance` | Immutable SHA-256 audit log tracking every analytical decision, timestamp, and sworn badge ID. |

---

## 6. Technology Stack

- **Framework:** Next.js 16 (App Router with Turbopack)
- **UI & State:** React 19, Tailwind CSS v4, Lucide Icons, Zustand 5
- **3D Visualization:** Three.js with WebGL context recovery and SVG topological fallback
- **Language:** TypeScript 5 (Strict mode)
- **Deployment Target:** Vercel (Edge-optimized, zero-config serverless deployment)

---

## 7. Repository Capability Integration

MYCELIUM extracts and re-engineers algorithmic insights from across open-source intelligence and forensic research into native, self-contained TypeScript engines:

- **Entity & Graph Resolution:** Topological reasoning inspired by `OSINT_entity_resolution`, `entity_resolution_graph_osint`, and `splink`.
- **Cognitive Debiasing:** Competing hypothesis structuring inspired by `Analysis-of-Competing-Hypotheses` and `EMR-ACH`.
- **Forensics & Dark Web Analytics:** Artifact modeling inspired by `Open-Source-Blockchain-Forensics`, `TorCrawl`, and `onionscan3`.
- **Evidence Management:** Chain-of-custody and investigative triage patterns inspired by `locard`, `AEGIS`, and `OSINT-War-Room`.

---

## 8. Project Structure

```
mycelium/
├── src/
│   ├── app/
│   │   ├── globals.css              # Tactical police intelligence design system
│   │   ├── layout.tsx               # Root layout & font metadata
│   │   └── page.tsx                 # Dynamic module router & lazy loading
│   ├── components/
│   │   ├── 3d/
│   │   │   └── EvidenceConstellation3D.tsx # SSR-safe WebGL 3D canvas with 2D fallback
│   │   ├── investigation/
│   │   │   └── RightContextInspector.tsx  # Slide-over entity & evidence inspector
│   │   └── layout/
│   │       └── Shell.tsx            # Tri-pane desktop command shell
│   ├── data/
│   │   └── mock/
│   │       └── fixtures.ts          # ~33KB Synthetic investigation dataset
│   ├── features/                    # Feature domain modules
│   │   ├── blockchain/
│   │   ├── cases/
│   │   ├── command-center/
│   │   ├── darkweb/
│   │   ├── entities/
│   │   ├── evidence/
│   │   ├── graph/
│   │   ├── hypotheses/
│   │   ├── investigation/
│   │   ├── leads/
│   │   ├── provenance/
│   │   └── temporal/
│   ├── lib/
│   │   └── utils.ts                 # Formatting, IDs, and cryptographic helpers
│   ├── services/
│   │   ├── adapters/                # Evidence normalization adapters
│   │   └── intelligence/            # Core original intelligence engines
│   ├── store/
│   │   └── intelligence.ts          # Zustand global reactive state
│   └── types/                       # Domain data models & interfaces
├── public/                          # Static assets
├── .env.example                     # Environment template (no secrets)
├── DEPLOYMENT.md                    # Exact Vercel deployment guide
├── next.config.ts                   # Next.js configuration
├── package.json                     # Dependencies & build scripts
└── tsconfig.json                    # TypeScript compiler configuration
```

---

## 9. Local Setup & Development

### Prerequisites
- Node.js 20.x or 22.x LTS
- npm 10.x+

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

## 10. Environment Variables

All variables are documented in `.env.example`:

```bash
NEXT_PUBLIC_APP_NAME="MYCELIUM"
NEXT_PUBLIC_APP_ENV="production"
NEXT_PUBLIC_APP_VERSION="1.0.0"
NEXT_PUBLIC_ENABLE_3D="true"
NEXT_PUBLIC_DEMO_MODE="true"
```

No secrets or private keys are required for standalone deployment.

---

## 11. Build Verification

To verify production compilation locally:

```bash
npm run build
```

Expected output:
```
▲ Next.js 16.3.2 (Turbopack)
✓ Compiled successfully
✓ Finished TypeScript in ~2.5s (0 errors)
✓ Generating static pages (4/4)
Route (app)
┌ ○ /
└ ○ /_not-found
```

---

## 12. Vercel Deployment

For step-by-step instructions on deploying MYCELIUM to Vercel via GitHub or the Vercel CLI, see **[`DEPLOYMENT.md`](./DEPLOYMENT.md)**.
