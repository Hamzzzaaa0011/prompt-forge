<p align="center">
  <img src="public/preview/logo-banner.svg" alt="PromptForge" width="600" />
</p>

<h3 align="center">Craft prompts like a studio, not a script.</h3>

<p align="center">
  <em>Cinematic AI prompt studio for crafting, iterating, and shipping high‑quality prompts with speed and clarity.</em>
</p>

<p align="center">
  <a href="https://promptforge-virid-gamma.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-Vercel-000?style=flat-square&logo=vercel" alt="Live Demo" /></a>
  <a href="#"><img src="https://img.shields.io/badge/Backend-Render-46E3B7?style=flat-square&logo=render" alt="Render" /></a>
  <img src="https://img.shields.io/badge/version-1.0.0-7C3AED?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License" />
</p>

---

## ✦ What is PromptForge?

**PromptForge** is a premium prompt‑crafting studio that blends cinematic UI, fast iteration, and modern AI workflows into a focused creative environment. Built for designers, founders, and builders who want to *ship ideas faster* with better prompts.

PromptForge is designed to make prompt engineering feel structured, elegant, and fast — combining a modern interface, dual AI engines, and a workflow focused on iteration. The UI uses glassmorphism, dramatic gradients, and subtle motion to create a product that feels like a real startup.

> **"Not just code. This is a designed, shipped, and packaged product."**

---

## ✦ Screenshots

| Hero | Prompt Studio | Admin Console |
|:---:|:---:|:---:|
| ![Hero](public/preview/hero.svg) | ![Studio](public/preview/transform.svg) | ![Admin](public/preview/admin.svg) |

---

## ✦ Features

| Feature | Description |
|---|---|
| 🎯 **Prompt Transform** | Paste rough ideas → receive structured, production‑ready AI prompts |
| ⚡ **Variant Comparison** | Generate and compare Simple, Advanced, and Max Pro variants side‑by‑side |
| 📊 **Quality Scoring** | Animated score badge with clarity, specificity, constraints, and structure breakdown |
| 🔀 **Prompt Modes** | Switch between Creative, Concise, and Technical prompt modes |
| 📜 **History & Recall** | Full session history with instant restore and export |
| 🛡️ **Admin Console** | Activity tracking, configuration, and usage analytics at `/admin` |
| 🎬 **Cinematic UI** | Custom cursor, GSAP animations, smooth scrolling, glassmorphism cards |
| 🌗 **Split‑Pane View** | Before/after comparison with side‑by‑side prompt diff |
| 📋 **Multi‑Format Export** | Copy as Text, Markdown, or JSON with one click |

---

## ✦ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 3 |
| **Animation** | GSAP · Motion (Framer Motion) · Lenis |
| **State** | Zustand |
| **AI Providers** | Hugging Face · Ollama · Gemini API · Groq API |
| **Database** | SQLite (optional backend) |
| **Testing** | Vitest |
| **Deploy** | Vercel (frontend) · Render (backend) |

---

## ✦ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client (Next.js)                      │
│  ┌──────────┐  ┌──────────┐  ┌───────────┐  ┌────────┐ │
│  │  Prompt   │  │  Output  │  │  History  │  │ Admin  │ │
│  │  Input    │  │  Panel   │  │  Panel    │  │ Panel  │ │
│  └────┬─────┘  └────┬─────┘  └───────────┘  └────────┘ │
│       │              │                                   │
│       └──────┬───────┘                                   │
│              ▼                                           │
│     ┌─────────────────┐                                  │
│     │  Zustand Store   │                                 │
│     └────────┬────────┘                                  │
│              ▼                                           │
│     ┌─────────────────┐    ┌──────────────────┐          │
│     │  /api/transform  │───▶│  Prompt Engine    │         │
│     └────────┬────────┘    │  (TypeScript)     │         │
│              │             └──────────────────┘          │
└──────────────┼──────────────────────────────────────────┘
               ▼
     ┌───────────────────┐
     │  AI Providers      │
     │  HF · Ollama · etc │
     └───────────────────┘
```

---

## ✦ Getting Started

### Prerequisites

- **Node.js** (LTS recommended)
- **npm** or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/Hamzzzaaa0011/prompt-forge.git
cd prompt-forge

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your API keys

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## ✦ Environment Variables

| Variable | Purpose |
|---|---|
| `OLLAMA_BASE_URL` | Local Ollama endpoint |
| `OLLAMA_MODEL` | Default local model name |
| `HF_API_TOKEN` | Hugging Face API token |
| `HF_MODEL` | Hugging Face model name |
| `ENABLE_PROVIDER_FALLBACK` | Provider fallback toggle |
| `NEXT_PUBLIC_DEFAULT_MODE` | Default mode (`local` or `hosted`) |
| `NEXT_PUBLIC_APP_URL` | Public app URL |
| `ADMIN_ACCESS_KEY` | Admin access secret |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token |

See [`.env.example`](.env.example) for the full list.

---

## ✦ Deployment

### Frontend → Vercel

1. Import the repository in [Vercel](https://vercel.com)
2. Set environment variables from `.env.example`
3. Deploy — builds automatically on push

### Backend → Render (optional)

If running a Flask API backend, deploy to [Render](https://render.com) and point the frontend to the API base URL.

---

## ✦ What Makes This Senior‑Level

| Signal | Evidence |
|---|---|
| **Visual Polish** | Glassmorphism, custom cursor, GSAP micro‑animations |
| **Product Storytelling** | Clear design intent, not just code |
| **UX Architecture** | Polished empty states, loading flows, edge cases |
| **Multi‑API Integration** | Provider fallback, streaming, quality gates |
| **Admin Instrumentation** | Real usage tracking and configuration |

> Recruiters see: *"This candidate can design, ship, and package a product."*

---

## ✦ Roadmap

- [ ] Gemini and Groq provider adapters
- [ ] Prompt libraries and reusable templates
- [ ] Shareable prompt sessions with version history
- [ ] Prompt score meter (clarity, specificity gauge)
- [ ] Ambient gradient animation on hero
- [ ] Expanded admin analytics with usage cohorts

---

## ✦ Product Philosophy

> *"Crafting prompts with the precision of product design."*

PromptForge is built like a real product: visual clarity, minimal friction, and precise output control. Every interaction should feel deliberate and cinematic while supporting fast, practical iteration.

**Mood:** Cinematic · Minimal · Premium Studio
**Palette:** Graphite · Deep Black · Cyan Glow · Soft Purple
**Texture:** Glass + Soft Blur + Grain

---

## ✦ Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for guidelines.

## ✦ License

This project is licensed under the MIT License — see [`LICENSE`](LICENSE) for details.

---

<p align="center">
  <strong>Built by <a href="https://github.com/Hamzzzaaa0011">Hamza Malik</a> × Team Skyle</strong>
  <br />
  <em>Building cinematic, UX‑first AI products.</em>
</p>
