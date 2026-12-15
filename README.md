<div align="center">

# FARID MAHMOUDI

**Source code for my personal portfolio, developer playground, and technical blog at [mahmoudi.ma](https://mahmoudi.ma).**  
I'm a first-year PhD student in Artificial Intelligence and a Software Engineer building practical AI tools, web applications, and automated workflows.

[![Live Site](https://img.shields.io/badge/Live-mahmoudi.ma-0A0A0A?style=for-the-badge&logo=vercel&logoColor=white)](https://mahmoudi.ma)
[![Astro](https://img.shields.io/badge/Astro-6.3-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

[Visit Live Site](https://mahmoudi.ma) · [Services](https://mahmoudi.ma/services) · [Playground](https://mahmoudi.ma/playground) · [Contact Me](https://mahmoudi.ma/contact)

</div>

---

## Overview

I designed and built this site around a **static-first architecture**: Astro pre-renders all public pages at build time for speed and SEO, React powers the interactive tools in the browser, and a lightweight PHP endpoint handles my contact form on cPanel—so production runs with **no database or Node.js server**.

### What's Inside

- **Astro + React Islands** — Static sections (`Hero`, `Projects`, `Skills`, `Languages`) combined with interactive React views (`Experience`, `Education`, `Services`, `Playground`, `Contact`).
- **Light / Dark / System Theme** — Instant theme switching without flash-of-unstyled-content, synced with system preferences.
- **Image Optimization Pipeline** — A pre-build Sharp script generates responsive WebP variants into `public/optimized/` and keeps `src/data/image-manifest.json` up to date.
- **Browser Playground** — Client-side utility tools starting with an in-browser Image-to-PDF converter that processes everything locally with zero uploads.
- **Markdown Blog + Web Editor** — Typed Astro content collection paired with a `/admin/` publisher UI that commits Markdown posts via the GitHub Contents API (tokens stay strictly in memory).
- **Hardened PHP Contact API** — Origin verification, strict UTF-8 and header validation, honeypot protection, MIME-encoded subjects, and file-locked IP/email rate limiting.
- **Automated CI/CD** — GitHub Actions runs PHP unit tests, local HTTP checks, deployment dry-runs, and FTPS sync to my cPanel host on every push to `main`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework & UI** | Astro `6.3.3`, React `19.2.6`, Tailwind CSS `4.3.0`, TypeScript `6.0.3` |
| **Icons & Typography** | Phosphor Icons, Sora, Playpen Sans Arabic, Caveat Brush, Kalam |
| **Asset Pipeline** | Sharp `0.34.5` (automated responsive WebP optimization) |
| **Backend Endpoint** | PHP 8+ (`public/api/contact.php`) + Apache `.htaccess` |
| **CI/CD & Hosting** | GitHub Actions, `lftp` (explicit FTPS), cPanel |

---

## Running Locally

**Requirements:** Node.js `>= 22.12.0` and npm `>= 9.6.5`. No environment variables or deployment secrets are required locally.

```sh
# 1. Install dependencies
npm ci

# 2. Optimize images & start the local dev server
npm run dev
```

To build and preview the same static bundle that CI deploys:

```sh
npm run build:portfolio
npm run preview
```

The generated site is written to `dist/`.

---

## Repository Structure

| Path | Responsibility |
| --- | --- |
| [`src/pages/`](src/pages/) | Routes (`/`, `/about`, `/services`, `/playground`, `/blog`, `/contact`, `/admin`, `/privacy`, `/terms`) |
| [`src/components/`](src/components/) | Astro sections and interactive React islands |
| [`src/layouts/`](src/layouts/) & [`src/styles/`](src/styles/) | Base HTML document, theme initialization, and global Tailwind tokens |
| [`src/content.config.ts`](src/content.config.ts) | Blog Markdown collection loader and Zod schema |
| [`public/`](public/) | Static media, `api/contact.php`, and Apache `.htaccess` |
| [`scripts/`](scripts/) & [`tests/`](tests/) | Image optimizer, FTPS upload rules, and regression checks |
| [`python_backend/app.py`](python_backend/app.py) | Standalone Flask media service (not deployed in the portfolio CI workflow) |

---

## Writing & Content Updates

### Blog Posts
To publish a new post, I add a Markdown file under `src/content/blog/<slug>.md`:

```markdown
---
title: "Field Notes on AIOps Root Cause Analysis"
description: "Lessons learned parsing unstructured server logs with Drain3 and Isolation Forest."
pubDate: 2026-12-15
tags: ["AI", "AIOps", "Machine Learning"]
---

Your content here...
```

The build generates `/blog/<slug>/` automatically. The schema also supports `updatedDate`, `tags`, and `image`. I can also publish directly from `/admin/` using a GitHub personal access token (cleared from memory on reload or publish).

### Images
Running `npm run dev`, `npm run build:portfolio`, or `npm run optimize:images` runs [`scripts/optimize-images.mjs`](scripts/optimize-images.mjs), creating responsive WebP files in `public/optimized/` and updating [`src/data/image-manifest.json`](src/data/image-manifest.json).

---

## Contact Endpoint (`POST /api/contact.php`)

Accepts `application/json` with `name`, `email`, `message`, and optional `subject`:

- Validates UTF-8 strings, blocks control characters/header injection, and enforces field length limits.
- Verifies `HTTP_ORIGIN` against `https://mahmoudi.ma` and `https://www.mahmoudi.ma` when present.
- Applies file-locked per-IP and per-email rate limiting in PHP's temp directory (returning HTTP `429` with `Retry-After`).

---

## Testing

All test suites run locally and in CI without hosting credentials:

```sh
npm run test:contact
python3 tests/contact_http.py
python3 tests/deploy_cpanel.py
```

- [`tests/contact.php`](tests/contact.php) — Input validation, mail header safety, and rate limiting.
- [`tests/contact_http.py`](tests/contact_http.py) — End-to-end HTTP checks against a local PHP server.
- [`tests/deploy_cpanel.py`](tests/deploy_cpanel.py) — Verifies [`scripts/deploy-cpanel.lftp`](scripts/deploy-cpanel.lftp) preserves excluded paths (`marocsaharatrekking/`, `.well-known/`) and remote-only files.

---

## Deployment

Every push to `main` triggers [`.github/workflows/deploy-cpanel.yml`](.github/workflows/deploy-cpanel.yml):
1. Installs dependencies and runs all three test suites.
2. Runs `npm run build:portfolio` and checks that `dist/index.html`, `dist/api/contact.php`, and `dist/.htaccess` are non-empty.
3. Syncs `dist/` to `public_html/` over explicit FTPS (port 21) using `FTP_SERVER`, `FTP_USERNAME`, and `FTP_PASSWORD` repository secrets.

For manual deployments, upload the contents of `dist/` (including `.htaccess`) to `public_html/`.

> **Note on `MOROCCO SAHARA TREKKING` submodule:** Use `npm run build:portfolio` for portfolio-only builds; `npm run build` also attempts to build and package the separate Next.js companion site at `/marocsaharatrekking/`.

---

## Let's Connect

If you'd like to collaborate, discuss a project, or just connect:

- **Website:** [mahmoudi.ma](https://mahmoudi.ma)
- **Email:** [contact@mahmoudi.ma](mailto:contact@mahmoudi.ma)
- **GitHub:** [@MAHMOUDIFARID](https://github.com/MAHMOUDIFARID)
