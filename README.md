<div align="center">

# FARID MAHMOUDI — Personal Portfolio

**Source code for [mahmoudi.ma](https://mahmoudi.ma)** — the personal portfolio, developer playground, and technical blog of **FARID MAHMOUDI** (PhD student in Artificial Intelligence & Software Engineer).

[![Live Site](https://img.shields.io/badge/Live-mahmoudi.ma-0A0A0A?style=for-the-badge&logo=vercel&logoColor=white)](https://mahmoudi.ma)
[![Astro](https://img.shields.io/badge/Astro-6.3-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

[Visit Live Portfolio](https://mahmoudi.ma) · [Services](https://mahmoudi.ma/services) · [Playground](https://mahmoudi.ma/playground) · [Contact](https://mahmoudi.ma/contact)

</div>

---

## Overview

Built with a **static-first architecture**: Astro pre-renders public routes at build time for fast page loads and clean SEO, React powers interactive islands in the browser, and a hardened PHP endpoint handles contact submissions on shared cPanel hosting—requiring **no database or Node.js runtime in production**.

### Key Highlights

- **Astro + React Islands Architecture** — Static-first sections (`Hero`, `Projects`, `Skills`, `Languages`) paired with interactive React views (`Experience`, `Education`, `Services`, `Playground`, `Contact`).
- **Light / Dark / System Theme Engine** — Instant theme switching with zero flash-of-unstyled-content and OS preference synchronization.
- **Automated Image Pipeline** — Pre-build Sharp optimizer generates responsive WebP variants (`public/optimized/`) and maintains `src/data/image-manifest.json`.
- **Browser Playground** — Client-side utility tools starting with an in-browser Image-to-PDF converter (zero server uploads).
- **Markdown Blog + Web Publisher** — Typed Astro content collection with an optional `/admin/` UI backed by the GitHub Contents API (token kept in memory only).
- **Hardened PHP Contact API** — Origin checks, strict UTF-8/header validation, honeypot filtering, MIME-encoded subjects, and file-locked IP/email rate limiting.
- **Automated CI/CD** — GitHub Actions runs PHP unit tests, local HTTP integration tests, deployment dry-runs, and explicit FTPS sync to cPanel on push to `main`.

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

## Quick Start

**Requirements:** Node.js `>= 22.12.0` and npm `>= 9.6.5`. No environment variables or deployment credentials are needed to run locally.

```sh
# 1. Install dependencies
npm ci

# 2. Optimize images & start the Astro dev server
npm run dev
```

To build and preview the same static output deployed by CI:

```sh
npm run build:portfolio
npm run preview
```

The production output directory is `dist/`.

---

## Project Structure

| Path | Responsibility |
| --- | --- |
| [`src/pages/`](src/pages/) | File-based routes (`/`, `/about`, `/services`, `/playground`, `/blog`, `/contact`, `/admin`, `/privacy`, `/terms`) |
| [`src/components/`](src/components/) | Astro sections and interactive React islands |
| [`src/layouts/`](src/layouts/) & [`src/styles/`](src/styles/) | Base HTML document, theme bootstrap, and global Tailwind theme tokens |
| [`src/content.config.ts`](src/content.config.ts) | Blog collection loader and Zod frontmatter schema |
| [`public/`](public/) | Static assets, `api/contact.php`, and Apache `.htaccess` |
| [`scripts/`](scripts/) & [`tests/`](tests/) | Image optimization, FTPS upload rules, and automated tests |
| [`python_backend/app.py`](python_backend/app.py) | Standalone Flask media service (not deployed by the portfolio workflow) |

---

## Content & Blog

### Adding a Blog Post
Add a Markdown file under `src/content/blog/<slug>.md`:

```markdown
---
title: "Field Notes on AIOps Root Cause Analysis"
description: "Lessons learned parsing unstructured server logs with Drain3 and Isolation Forest."
pubDate: 2026-12-15
tags: ["AI", "AIOps", "Machine Learning"]
---

Your content here...
```

The next build generates `/blog/<slug>/`. The schema also accepts `updatedDate`, `tags`, and `image`. The `/admin/` route provides a browser-based Markdown publisher using a user-supplied GitHub personal access token (never persisted to storage).

### Image Optimization
Running `npm run dev`, `npm run build:portfolio`, or `npm run optimize:images` invokes [`scripts/optimize-images.mjs`](scripts/optimize-images.mjs), outputting responsive WebP variants into `public/optimized/` and updating [`src/data/image-manifest.json`](src/data/image-manifest.json).

---

## Contact Endpoint (`POST /api/contact.php`)

Accepts `application/json` with required fields `name`, `email`, and `message`, plus optional `subject`.

- Validates UTF-8 strings, rejects control characters/header injection, and enforces max field lengths.
- Verifies `HTTP_ORIGIN` against allowed production domains (`https://mahmoudi.ma`, `https://www.mahmoudi.ma`) when supplied.
- Applies file-locked per-IP and per-email rate limits in PHP's temp directory (returning HTTP `429` with `Retry-After`).

Hosting requires PHP with a writable temporary directory and a working `mail()` transport.

---

## Testing

All test suites run locally and in CI on Ubuntu without hosting credentials:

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

Pushes to `main` trigger [`.github/workflows/deploy-cpanel.yml`](.github/workflows/deploy-cpanel.yml):
1. Installs dependencies and runs all three test suites.
2. Runs `npm run build:portfolio` and verifies `dist/index.html`, `dist/api/contact.php`, and `dist/.htaccess`.
3. Syncs `dist/` to `public_html/` over explicit FTPS (port 21) when `FTP_SERVER`, `FTP_USERNAME`, and `FTP_PASSWORD` repository secrets are configured.

For manual updates, upload the contents of `dist/` (including `.htaccess`) into `public_html/`.

> **Note on `MOROCCO SAHARA TREKKING` submodule:** Use `npm run build:portfolio` for portfolio-only builds; `npm run build` also attempts to build and package the separate Next.js companion site at `/marocsaharatrekking/`.

---

## Contact

- **Author:** FARID MAHMOUDI
- **Website:** [mahmoudi.ma](https://mahmoudi.ma)
- **Email:** [contact@mahmoudi.ma](mailto:contact@mahmoudi.ma)
- **GitHub:** [@MAHMOUDIFARID](https://github.com/MAHMOUDIFARID)
