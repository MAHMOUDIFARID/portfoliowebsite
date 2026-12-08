# Mahmoudi portfolio

Source for [mahmoudi.ma](https://mahmoudi.ma), Farid Mahmoudi's portfolio and blog. Astro generates the public pages at build time. React handles interactive features in the browser, and a PHP endpoint handles contact form submissions on the host. The portfolio requires no application database or Node.js server in production.

## Quick start

From the repository root, use Node.js 22.12.0 or later and npm 9.6.5 or later. CI uses Node.js 22. The portfolio runs locally without environment variables, deployment credentials, or the trekking submodule.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. To build and serve the same static output that CI deploys, stop the development server and run:

```sh
npm run build:portfolio
npm run preview
```

The output directory is `dist/`. Both Astro servers serve the frontend. To exercise the PHP endpoint locally, use the HTTP test below.

## Repository guide

| Path | Responsibility |
| --- | --- |
| [src/pages/](src/pages/) | File-based routes for the portfolio, services, contact form, playground, blog, editor, and legal pages. |
| [src/layouts/](src/layouts/) and [src/styles/](src/styles/) | Shared document layout, theme initialization, and global styles. |
| [src/components/](src/components/) | Portfolio content and interactive React components. The playground currently lists one tool, a browser-based image-to-PDF converter. |
| [src/content.config.ts](src/content.config.ts) | Markdown collection and front matter schema used to build the blog index and article pages. |
| [public/](public/) | Files copied into the build, including media, the PHP endpoint, and Apache configuration. |
| [scripts/](scripts/) and [tests/](tests/) | Asset generation, packaging, upload rules, and regression checks. |
| [python_backend/app.py](python_backend/app.py) | Separate Flask media service with health, metadata, and download endpoints. The portfolio workflow does not deploy it, and the playground does not list the downloader. |

The [npm lockfile](package-lock.json) resolves Astro 6.3.3, React 19.2.6, Tailwind CSS 4.3.0, and TypeScript 6.0.3. [Astro configuration](astro.config.mjs) registers React and the Tailwind Vite plugin.

## Editing content

**Portfolio pages.** Start with the route in `src/pages/` and follow its component imports. For example, [the home page](src/pages/index.astro) composes the profile, projects, experience, and education sections. The home page newsletter form submits to FormSubmit, independently of the PHP contact form.

**Images.** The development and build scripts run [the Sharp optimizer](scripts/optimize-images.mjs) before Astro. It writes responsive variants under `public/optimized/` and updates the tracked [image manifest](src/data/image-manifest.json). When changing an image handled by the optimizer, review the manifest diff alongside the source image.

**Blog posts.** Add a Markdown file such as `src/content/blog/field-notes.md`, creating the directory if needed. The following is a minimal post:

```markdown
---
title: "Field notes"
description: "Notes from a model evaluation."
pubDate: 2026-01-15
---

The evaluation compares two model configurations.
```

The next build generates `/blog/field-notes/`. The schema also accepts `updatedDate`, `tags`, and `image`. A fresh checkout contains no posts, so Astro reports an empty collection and still builds the blog index.

The browser editor at `/admin/` provides a second publishing path. It creates or updates a Markdown file on `main` through the GitHub Contents API. The page is public. GitHub authorizes the write using a token entered by the editor with permission to write repository contents. Drafts persist in browser local storage. The token stays in memory and is cleared after a successful publish or page reload. Fork maintainers should review the target repository and branch in [the editor component](src/components/AdminBlogReact.tsx) before publishing.

## Contact endpoint

`POST /api/contact.php` accepts JSON with required fields `name`, `email`, and `message`, plus an optional `subject`. Responses contain `success` and `message`. The handler validates the sender address, rejects control characters in header fields, checks the origin when supplied, and rate-limits requests using files in PHP's temporary directory. Rate-limited requests receive HTTP 429 with a `Retry-After` header.

Hosting requires PHP with a writable temporary directory and a working `mail()` transport. When deploying to another domain, review the fixed recipient and allowed origins in [the handler](public/api/contact.php).

## Testing

CI runs the following checks on Ubuntu with PHP CLI, Python 3, and `lftp` available on `PATH`:

```sh
npm run test:contact
python3 tests/contact_http.py
python3 tests/deploy_cpanel.py
```

The [PHP suite](tests/contact.php) exercises input validation, mail handling, and rate limiting. The [HTTP test](tests/contact_http.py) starts a local PHP server with mail delivery disabled. The [deployment test](tests/deploy_cpanel.py) runs the actual upload rules against local directories and checks that unrelated files survive an update. None of these checks requires hosting credentials.

## Deployment

The [GitHub Actions workflow](.github/workflows/deploy-cpanel.yml) runs on pushes to `main` and manual runs on that branch. It installs dependencies, runs the three checks above, builds the portfolio, and verifies that `dist/index.html`, `dist/api/contact.php`, and `dist/.htaccess` are present and nonempty.

For uploads, configure the repository secrets `FTP_SERVER` (hostname only), `FTP_USERNAME`, and `FTP_PASSWORD`. The FTP login must be able to enter an existing `public_html/` directory. If any secret is missing, the workflow skips the upload after verifying the build.

The [upload rules](scripts/deploy-cpanel.lftp) use explicit FTPS on port 21 with certificate verification. Assets are uploaded before HTML. The transfer excludes `marocsaharatrekking/` and `.well-known/` and preserves remote-only files. Consequently, removing a page from Git does not remove its previously deployed copy. For a manual portfolio update, upload the **contents** of `dist/`, including `.htaccess`, into `public_html/`.

### Trekking companion

The separate Next.js site at `/marocsaharatrekking/` is tracked as a [Git submodule](.gitmodules). The root `npm run build` command also attempts to package that site. Its [packaging script](scripts/build-trekking.mjs) expects `scripts/build-cpanel.cjs` and `scripts/check-cpanel.cjs` inside the submodule. The pinned revision (`943ef47`) contains neither file, so the combined build and `npm run build:trekking` cannot complete from a clean checkout. Use `npm run build:portfolio` for changes to the main site.

## License

The repository does not declare a project license.
