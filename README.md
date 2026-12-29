# NAGAHSS

Website promosi resmi Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan (Disporapar Kab. HSS) — Baadat, Babakat, Babarkat.

---

## Stack

- **Framework & Runtime:** Nuxt 4 (`nuxt@4.7.1`), Vue 3 (`vue@3.5.48`), Nitro, Node.js `v22+` (tested `v26.15.1`), `pnpm`
- **UI & Styling:** Tailwind CSS v4, Nuxt UI v4 (`@nuxt/ui`), self-hosted `Aspekta` (500/600) & `Fira Mono` (500) via Fontsource
- **SEO & Media:** `@nuxtjs/seo` (sitemap, robots, JSON-LD `WebSite`/`Organization`/`Event`, meta), `@nuxt/image` (`webp`/`avif`)
- **Validation & Testing:** Zod v4, Vitest v5
- **Tooling & DX:** TypeScript 5.9, ESLint 10 (`@nuxt/eslint`, `eslint-config-prettier`), Prettier 3 (`@ianvs/prettier-plugin-sort-imports`, `prettier-plugin-tailwindcss`), Lefthook, GNU Make

> _Scope saat ini mencakup landing page promosi & fondasi SEO; integrasi backend (Supabase, Drizzle ORM, Better Auth, pendaftaran anggota, dan CMS blog) direncanakan pada fase berikutnya._

---

## Project Structure

```text
.
├── app/
│   ├── assets/css/          # Tailwind CSS v4 theme tokens, fluid typography & motion rules (main.css)
│   ├── components/
│   │   ├── landing/         # Band sections (Header, Hero, About, Motto, Pillars, Agenda, Programs, Faq, Cta, Footer, CollabModal)
│   │   └── ui/              # Shared primitives (UiActionButton, UiArrowIcon, UiBackToTop, UiSectionEyebrow)
│   ├── composables/         # useCollabModal, useScrollReveal
│   ├── constants/           # Landing content & site identity data (landing.ts)
│   ├── layouts/             # Default layout shell (default.vue)
│   ├── pages/               # Landing page & SEO/JSON-LD setup (index.vue)
│   ├── app.config.ts        # Nuxt UI theme overrides
│   └── app.vue              # Root Nuxt shell
├── public/images/           # Optimized editorial & logo assets (logo.png, pub-*.jpg)
├── shared/
│   ├── types/               # Shared TypeScript interfaces (landing.ts)
│   └── utils/               # Zod schemas & helpers (collab-schema.ts, format-stat.ts)
├── tests/                   # Vitest unit tests (collab-schema, format-stat, landing-content)
├── .editorconfig            # Editor formatting defaults
├── .gitignore               # Ignored build outputs, env files & .agents/
├── .prettierignore          # Prettier ignore rules
├── DESIGN.md                # Gading & Burgundy editorial design system specification
├── eslint.config.mjs        # ESLint 10 + @nuxt/eslint + Prettier flat config
├── lefthook.yml             # Pre-commit (lint/format) & pre-push (typecheck) hooks
├── Makefile                 # Developer task automation
├── nuxt.config.ts           # Nuxt, SEO, image & Fontsource configuration
├── package.json             # Dependencies and scripts
├── pnpm-workspace.yaml      # pnpm workspace & build approvals
├── prettier.config.mjs      # Prettier + import sort + Tailwind class sort config
├── skills-lock.json         # Reproducible agent skill lockfile
├── tsconfig.json            # TypeScript configuration
├── vitest.config.ts         # Vitest configuration
└── README.md
```

---

## Prerequisites

- **Node.js:** `v22+` (tested `v26.15.1`)
- **pnpm:** `v12+`
- **GNU Make:** Optional (for `make` shortcuts)

---

## How to Run This Project

### 1. Install Dependencies

```bash
make install
# or: pnpm install
```

### 2. Configure Optional Environment Variable

Set `NUXT_PUBLIC_SITE_URL` if deploying to a custom domain. It defaults to `https://nagahss.id` and controls canonical URLs, sitemap entries, and JSON-LD structured data.

```bash
# PowerShell:
$env:NUXT_PUBLIC_SITE_URL="https://nagahss.id"

# Bash/zsh:
export NUXT_PUBLIC_SITE_URL="https://nagahss.id"
```

### 3. Start Dev Server

```bash
make dev
# or: pnpm run dev
```

Open `http://localhost:3000`.

### 4. Verify Code Quality & Tests

```bash
make check
# runs: format-check, lint, typecheck, and test
```

### 5. Build & Preview Production Bundle

```bash
make build
make preview

# Or generate static output:
make generate
```

### 6. Install Git Hooks _(Optional)_

```bash
make hooks-install
# or: pnpm run hooks:install
```

Installs Lefthook hooks (`pre-commit`: ESLint fix & Prettier write on staged files; `pre-push`: `pnpm typecheck`).

---

## Available Commands (Makefile)

| Command              | Equivalent               | Description                                         |
| :------------------- | :----------------------- | :-------------------------------------------------- |
| `make install`       | `pnpm install`           | Install dependencies                                |
| `make dev`           | `pnpm run dev`           | Start Nuxt dev server                               |
| `make build`         | `pnpm run build`         | Build production application                        |
| `make generate`      | `pnpm run generate`      | Generate static site                                |
| `make preview`       | `pnpm run preview`       | Preview production build                            |
| `make lint`          | `pnpm run lint`          | Run ESLint                                          |
| `make lint-fix`      | `pnpm run lint:fix`      | Fix ESLint issues                                   |
| `make typecheck`     | `pnpm run typecheck`     | Run TypeScript check                                |
| `make format`        | `pnpm run format`        | Format files with Prettier                          |
| `make format-check`  | `pnpm run format:check`  | Check formatting with Prettier                      |
| `make test`          | `pnpm run test`          | Run Vitest unit tests                               |
| `make check`         | —                        | Run `format-check`, `lint`, `typecheck`, and `test` |
| `make hooks-install` | `pnpm run hooks:install` | Install Lefthook Git hooks                          |

---

## Design System & Deployment

### Design System

See [`DESIGN.md`](./DESIGN.md) for the full **Gading & Burgundy** editorial design system specification (`Aspekta` + `Fira Mono`, fluid type scale, flat tonal band alternation, sharp Burgundy arrow-box buttons, progressive scroll reveals, and `prefers-reduced-motion` rules).

### Deployment (Vercel)

Nuxt 4 uses Nitro with zero-config Vercel detection:

1. Import `https://github.com/tnnz20/nagahss` in Vercel.
2. Keep the default Nuxt framework preset and build command (`pnpm run build`).
3. Set `NUXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** to your production domain (e.g. `https://nagahss.id`).
4. Deploy.
