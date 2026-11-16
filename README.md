# Asquare Technologies website

The marketing site for Asquare Technologies (IT, security and AV systems, UAE and Canada). It is a static [Astro](https://astro.build) site: every page is built to plain HTML in `dist/`, with a little progressive-enhancement JavaScript (menus, enquiry form, project filters).

## Requirements

- Node.js 22.12 or newer

## Commands

```sh
npm ci            # install exact dependencies
npm run dev       # dev server with hot reload
npm run build     # build the static site into dist/
npm run preview   # serve dist/ locally
npm test          # run the tests (they read dist/, so run npm run build first)
```

## Project structure

| Path | What it holds |
|---|---|
| `src/data/` | The single source of facts: contact details, services, nav, industries, brands, clients, testimonials. Pages read from here; do not hard-code facts in components. |
| `src/content/projects/`, `src/content/insights/` | Astro content collections (Markdown plus frontmatter). The schema is in `src/content.config.ts`. |
| `src/pages/` | Routes. `[service].astro` builds the 10 service pages from `src/data/services.js`. |
| `src/components/`, `src/lib/`, `src/scripts/` | Components, helpers (enquiry validation, logos, projects) and client scripts. |
| `src/styles/tokens.css` | Design tokens (colours, spacing, focus ring). Use tokens, not literals. |
| `src/assets/` | Brand logos, client logos and site brand images (processed by Astro). |
| `public/` | Files served as-is (favicon, `og.jpg`, robots). |
| `docs/site/` | Specs: `DESIGN.md`, `CONTENT.md`, `FACTS.md`, `CLIENT-REQUESTS.md`, `REVIEW.md` and others. |
| `tests/` | Node test runner checks over the source and the built `dist/`. |

## Adding a project

Create `src/content/projects/<slug>.md`. The slug becomes the URL (`/projects/<slug>/`). Frontmatter fields (all required unless noted; use `null` for anything not yet supplied and the page shows a placeholder):

```yaml
---
title: Delayed-egress door security
client: null            # string or null
location: null          # string or null
year: null              # number or null
services: [cctv-camera-installation]   # service slugs from src/data/services.js
industry: null          # an industry id from src/data/industries.js, or null
challenge: null
result: null
brands: []              # brand ids from src/data/brands.js
photos: []              # image files, e.g. ../../assets/projects/x.jpg (add them under src/assets/projects/)
quote: null
draft: false
featured: true
description: "..."      # optional, 150-160 characters; overrides the generated meta description
order: 1                # optional, lower shows first
---
Optional Markdown body.
```

The meta description must be 150 to 160 characters. If the generated one is out of range, add a `description`. A test checks every built page. The Industries section on the home page and the industry filter on `/projects/` only link an industry once at least one project uses its `industry` id.

## Adding an insight post

Create `src/content/insights/<slug>.md`:

```yaml
---
title: "Post title"
date: 2026-11-12
service: cctv-camera-installation   # a service slug, shown as a related link on that service page
excerpt: "150-160 characters. Used as the meta description."
---
Markdown body. Use ## for sections.
```

`excerpt` must be 150 to 160 characters (enforced by the tests).

## Enquiry form: `PUBLIC_FORM_ENDPOINT`

`PUBLIC_FORM_ENDPOINT` is a build-time environment variable (copy `.env.example` to `.env`, or set it in the host's build settings). Rebuild after changing it.

- With JavaScript: the form validates inline, then POSTs JSON (including both `phone`, the normalised number, and `phoneRaw`, as typed) with `Accept: application/json`. Any 2xx response counts as success. On failure the visitor is offered a WhatsApp link.
- Without JavaScript: the form posts urlencoded to the same URL.
- Without the variable set: the form is hidden until JavaScript loads, then submitting opens WhatsApp with the message prefilled. With no JavaScript, only the WhatsApp link and the phone number show.

## Hosting

- Deploy the contents of `dist/` to any static host.
- Serve `dist/404.html` for paths that do not exist (with a 404 status).
- URLs use trailing slashes (`/contact/`). Configure the host to serve `/contact/index.html` for `/contact/`, and to redirect the no-slash form if it can.
- `sitemap.xml` and `robots.txt` are generated into `dist/`.
- Serve with brotli (or precompressed .br): the home page embeds 8 copies of the office scene SVG (hero, scroll scene, 6 mobile stills); brotli brings it to ~26 KB vs ~113 KB gzip (measured on the build). If the host is gzip-only, render the mobile stills as external lazy SVG files.

## Regenerating the social image

`public/og.jpg` (1200x630) is made by `scripts/make-og.py`. It needs `python3` and Pillow (`pip install pillow`):

```sh
python3 scripts/make-og.py
```
