# W3 Treasury OS — AI-Powered Financial Automation Dashboard

> Built with W3.io composable finance. Concept → prototype in one day.

![W3 Treasury OS](https://img.shields.io/badge/W3.io-Composable%20Finance-00e5ff?style=flat-square)
![Next.js 14](https://img.shields.io/badge/Next.js-14-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square)

## What This Is

A production-grade prototype demonstrating **AI-powered stablecoin treasury automation** using W3.io's composable finance primitives. It shows the full lifecycle of a USDC payment from detection → AI classification → automated routing → compliance logging.

## Core Workflow

```
USDC Received (Base)
       ↓
AI Classifier (97.3% accuracy)
       ↓
Route Engine (50/30/20 split)
  ├─ 50% → Treasury Wallet
  ├─ 30% → Yield Vault
  └─ 20% → Operations Wallet
       ↓
Compliance Log (immutable)
       ↓
Dashboard Update (real-time)
```

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
```

## Build & Deploy

```bash
npm run build
npm start

# Or deploy to Vercel in one command:
npx vercel
```

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS custom properties |
| Charts | Custom SVG (no library bloat) |
| Fonts | Syne (display) · IBM Plex Mono · DM Sans |
| Animations | CSS keyframes |
| Data | Mock (no backend required) |

## Folder Structure

```
w3-treasury/
├── src/
│   ├── app/
│   │   ├── globals.css       # Design tokens + animations
│   │   ├── layout.tsx
│   │   └── page.tsx          # Main dashboard (client component)
│   ├── components/
│   │   ├── MetricCard.tsx
│   │   ├── Sparkline.tsx
│   │   ├── BarChart.tsx
│   │   ├── Donut.tsx
│   │   ├── WorkflowDiagram.tsx
│   │   ├── AIAgentCard.tsx
│   │   ├── TransactionTable.tsx
│   │   └── ComplianceLog.tsx
│   └── lib/
│       └── data.ts            # Types + mock data + helpers
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Architecture

This is a **frontend-only MVP** demonstrating the UX and workflow logic. In production:

- **W3.io hooks** replace the mock `triggerPayment()` function, listening to on-chain USDC transfer events
- **AI classifier** becomes a Claude API call (`/v1/messages`) with transaction metadata
- **Route Engine** calls W3.io programmable finance APIs to split and dispatch transfers
- **Compliance Log** writes to an append-only on-chain store (e.g., Arweave or a Base L2 contract)
- **Real-time feed** connects via WebSocket or polling the W3.io event stream

## Screenshots to Take for X

1. **Full dashboard** — wide shot showing all 4 metric cards + workflow
2. **Workflow in motion** — click "Simulate Payment" and capture mid-routing (amber "PROCESSING" state)
3. **Transaction feed** — zoom on the live table with the new row highlighted in cyan
4. **AI Agent card** — close-up showing confidence scores and active state
5. **Compliance log** — the audit trail with timestamps and on-chain hash
6. **Wallet allocation** — donut chart + progress bars

## Sample X Post

```
Built an AI treasury automation dashboard in one day using @w3arew3 composable finance.

The flow:
⬡ USDC received on Base
◈ AI classifies the transaction type
⬢ Funds auto-routed: 50% treasury / 30% yield / 20% ops
◉ Compliance log sealed on-chain

Real-time dashboard, live transaction feed, AI agent status.
Concept → prototype in hours — that's composability.

#BuildInPublic #DeFi #Web3 @w3arew3
```

---

Built for the W3.io Builder Challenge · Tag @w3arew3
