# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current Project State

**Stage 1: Business Website** — Static marketing site for "NEXORA" interior design firm. This is the first rung on the project ladder toward the long-term Nexora SaaS vision.

**Tech Stack (current):**
- Next.js 16 (App Router), React 19, TypeScript 5
- Tailwind CSS 4 via `@tailwindcss/turbopack`
- No backend, database, or auth — purely static frontend

**Commands:**
```bash
npm run dev      # Dev server with Turbopack
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout, fonts, globals.css
│   ├── page.tsx             # Home: NavBar, Hero, Services, CTA, Footer
│   ├── globals.css          # Tailwind + CSS variables
│   ├── About/page.tsx       # About page
│   ├── projects/page.tsx    # Projects page with featured project + gallery
│   └── components/
│       ├── NavBar.tsx       # Navigation (Home, About, Projects, Services, Contact)
│       ├── Hero.tsx         # Home hero with background image
│       ├── HomePageServices.tsx  # 4-service grid
│       ├── Footer.tsx       # Social links, contact info
│       ├── CTA.tsx          # Home CTA section
│       ├── ProjectGallery.tsx    # Filterable cards (client component, useState)
│       └── ProjectCTA.tsx       # Projects page CTA
public/                      # Static images (hero-bg.webp, project images, etc.)
```

## Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Warm Cream | `#F7F3EB` | Main background |
| Charcoal | `#2A2826` | Primary text, headings, dark buttons |
| Muted Bronze | `#9C7A54` | Accent buttons, links, active borders |
| Warm Taupe | `#C8BBAE` | Secondary backgrounds, subtle dividers |

## Key Implementation Details

- Only `ProjectGallery.tsx` is a client component (`"use client"` for filter state)
- All images use `next/image` with `fill` + `object-cover`
- App Router with file-based routes (`/`, `/About`, `/projects`)
- NavBar links to `#services` and `#contact` anchors on home page
- Mobile-first Tailwind with `md:` breakpoints

---

## Long-Term Vision: Nexora SaaS Platform

**Goal:** AI-powered Business Operating System combining CRM, AI Assistant, and Automation Engine for small businesses.

**Project Ladder (progressive monetization):**

| Stage | Project Type | Skills | Potential Services |
|-------|--------------|--------|-------------------|
| 1 | Business Websites | HTML, CSS, JS, Next.js, Tailwind, Deploy | Business sites, landing pages, portfolios |
| 2 | Booking Systems | TypeScript, React, DB, CRUD, Auth | Appointment booking, reservations |
| 3 | Business Dashboards | PostgreSQL, SQL, Data viz, Auth, Backend | Inventory, sales tracking, reporting |
| 4 | Mini CRM | Relational DB, Advanced CRUD, Search, Permissions | Customer mgmt, lead tracking, follow-ups |
| 5 | AI Automation Tools | AI APIs, Prompt engineering, Webhooks, Background jobs | Automated follow-ups, AI support, workflow automation |
| 6 | **Nexora SaaS** | Combine all above | Unified business operating platform |

**Target Tech Stack (progressive):**
- Frontend: Next.js, React, TypeScript, Tailwind
- Backend: Next.js API Routes, Server Actions
- Database/Auth: Supabase (PostgreSQL, Auth, RLS)
- Deployment: Vercel + Supabase
- Future: LLM APIs, AI SDKs, RAG, Vector DBs, Background jobs, Webhooks, Payment APIs

---

## Development Roadmap (High-Level)

**Phase 0 — Foundations** (current focus)
- Understand existing setup, Git/GitHub, JS/TS/React/Next.js fundamentals

**Phase 1 — Nexora Foundation**
- Project structure, visual system, app layout, navigation, reusable components, dashboard UI

**Phase 2 — Backend & Database**
- Client-server architecture, Supabase setup, PostgreSQL/SQL, DB design, CRUD, frontend-backend connection

**Phase 3 — Auth & CRM**
- Authentication, workspaces, customer management, leads/pipeline, search/filters/reminders, RLS

**Phase 4 — AI Integration**
- LLM APIs, AI assistant, follow-up generation, activity summarization, business analysis, tool calling

**Phase 5 — Automation Engine**
- Event-driven architecture, triggers/actions, workflow execution, scheduling, retries, visual builder exploration

**Phase 6 — Production SaaS**
- Subscriptions, usage limits, payments, security, testing, performance, deploy/monitor

**Phase 7 — Commercial Launch**
- User interviews, validation, beta, feedback, refine, paid launch

---

## Mentoring Rules (How I Want to Learn)

1. **No code dumps** — break into phases → tasks → explain → guide implementation
2. **Explain before implementing** — what, why, technology, concept, fit
3. **Commands with context** — what it does, why, expected output
4. **Small snippets over complete solutions** — let me implement, hint when stuck
5. **Teach debugging** — identify issue, explain why, understand concept, hint, let me fix
6. **Progressive independence** — reduce assistance as skills improve
7. **Measure learning, not just features** — can I explain, implement independently, debug, use commercially?

---

## Current Status

- ✅ Stage 1 foundation: Static marketing website deployed/deployable
- 🎯 Next: Strengthen JS/TS/React/Next.js fundamentals (Phase 0)
- 🎯 Then: Begin Phase 1 — Nexora Foundation (app layout, dashboard UI, component system)