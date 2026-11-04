# Feature: Portfolio refactor + professional alignment

**Branch:** `feat/portfolio-refactor`
**Owner:** Oscar Francisco Reyes Guevara
**Started:** 2026-11-03
**Deadline driver:** employability event (2026-11-04)

## Goal

Replace the current single-page 2010-style portfolio with a multi-page, bilingual,
evidence-backed site that presents the real profile: backend and software architecture
built on an electronics-cybernetics foundation (sensor-to-server systems).

## Non-goals

- No build step, no framework, no npm dependency. GitHub Pages serves static files.
- No backend, no contact form that posts somewhere, no analytics.
- No invented projects, metrics, or roles. Every claim must trace to a repository,
  a live deployment, or the CV.
- Not touching `cv.pdf` content (CV typos are listed as follow-ups below).

## Diagnosis of the current site (evidence)

| Issue | Evidence |
| --- | --- |
| Content misaligned with the CV | Site shows YekpBackup, Biogestor, Ambrossia; CV leads with Milpa, Biogestor, Bombolab |
| Two of three projects have no real artifact | `Ambrossia` repo has no language and no code; `BackUp-Project` is unrelated to the CV |
| Placeholder images shipped to production | `img src="https://impactify.io/.../placeholder-5.png"` in two cards |
| Broken CSS | `background-color: transaprent;` (invalid keyword), `.project-box` fixed `height: 50rem`, header fixed `height: 34rem` |
| No responsive behavior | Fixed pixel widths (`300px` cards, `400px` avatar, `50%` columns) with no media queries |
| Dead markup | empty `<main class="projects">`, duplicate project containers |
| Spanish spelling errors | "agetriados", "ciente", "experiencia se ha centrando" |
| No SEO, no i18n, no a11y work | no meta description, no `lang` toggle, no skip link, no focus styles |

## Positioning (decided with the user)

- Target role: backend + software architecture, combined with the electronics/IoT
  background (both options chosen, not one).
- Language: Spanish default with an English toggle.
- Projects: Milpa, Biogestor, Bombolab, Docker-Lens (curated by the user).
- Scope: multi-page — home plus one page per project.

## Verified project facts (source of truth for copy)

- **Milpa** — Hackathon Nicaragua 2026. Go 1.26 backend, hexagonal architecture (ports and
  adapters), chi/v5, PostgreSQL 16 (pgx), Redis 7 cache, Elasticsearch 8.12 search,
  JWT + bcrypt with six roles, gorilla/websocket chat, golang-migrate, testify +
  testcontainers, Docker Compose. 80 route registrations / 79 distinct routes under
  `/api/v1`. Clients: React 19 + Vite + Tailwind v4 web, Flutter mobile. Live:
  https://milpa.duckdns.org/
- **Biogestor** — CIDTEA. Django 4.2 + PostgreSQL 16 + Redis 7 + Mosquitto MQTT,
  Next.js 14 + TypeScript + Tailwind frontend, Docker. Monolith-to-decoupled migration.
  MQTT ingestion, WebSocket realtime view, Gompertz prediction model, fills/sensors/
  inventory/calibration modules, JWT + roles, PDF reports. API reference published at
  https://charfranr.github.io/Biogestor/
- **Bombolab** — FABRI academic project. Rust 2024 core compiled to WASM (wasm-pack),
  React + Three.js visualizer, Denavit-Hartenberg (Craig convention) chains, forward
  kinematics validated by finite differences, inverse kinematics (DLS position solver +
  analytical 2-DOF wrist orientation solver), geometric 3x3 jacobian validated
  numerically, Arduino Nano serial control at 115200 baud, 75 mm parallel gripper,
  mdBook documentation with ADRs.
- **Docker-Lens** — Rust 2024 + PyO3, bollard (native Docker API), Click CLI.
  Detects PostgreSQL, MySQL, MariaDB, MongoDB and SQLite inside `docker-compose.yml`;
  resolves container IP and connects with no manual configuration. CSV export, migration
  to SQLite. Published on PyPI as `dlens-py`, version 1.0.6, seven releases.
  MIT licensed.

## Tasks

1. Create this ODD document, the Engram mirror, and the feature branch.
2. Curate real assets (screenshots and logos) into optimized WebP.
3. Write a deterministic site checker (i18n key parity, internal links, referenced
   assets) and observe it fail first.
4. Author the design system in `assets/css/styles.css`.
5. Author the ES/EN i18n layer and site JS.
6. Rebuild the home page.
7. Build the Milpa project page as the template.
8. Delegate the three remaining project pages to one writer subagent.
9. SEO, favicon, Open Graph, `robots.txt`, `sitemap.xml`, CV download, repo README.
10. Verify: checker green, desktop and mobile screenshots, external links, contrast.
11. Commit per work unit on the feature branch.
12. Close: report, deploy instructions, CV follow-ups.

## Acceptance criteria

- Every visible project has a real screenshot or artifact, a working link, and at least
  one verifiable metric.
- Layout works at 360, 768, 1440 px with no fixed pixel heights clipping content.
- Spanish and English render completely on every page; no untranslated key leaks.
- No external runtime dependency (fonts, CDN, JS libraries) is required to render.
- `python3 tools/check_site.py` exits 0.

## Follow-ups (out of scope, flagged to the user)

- `cv.typ` has "enfocado enfocado" duplicated and a broken "Inglés ([B1])" link markup.
- Decide whether the phone number stays public or only in the CV PDF.
- Add LinkedIn when available; the site currently links email, GitHub and the CV.
- Optional: screenshots of the Bombolab 3D visualizer (needs a local WASM build).

## Progress log

| # | Task | Status | Evidence |
| --- | --- | --- | --- |
| 1 | ODD document, mirror, branch | done | `4a26b12` |
| 2 | Real assets curated to WebP | done | `e425254` |
| 3 | Deterministic checker, observed red | done | `e48bc9b` (7 failures before the build) |
| 4 | Design system | done | `4e6ec2b` |
| 5 | ES/EN layer and site JS | done | `4e6ec2b` |
| 6 | Home page rebuilt | done | `6488ca7` |
| 7 | Milpa page as template | done | `bdcbfe6` |
| 8 | Three remaining pages (delegated to gentle-ai-worker) | done | `c3bbfe5` |
| 9 | SEO, sitemap, robots, 404, README, CV | done | `359753a` |
| 10 | Verification | done | checker `OK — 5 pages, no failures, 0 warnings`; 11 external links return 200; desktop 1200/1440 and mobile 390 captures reviewed in ES and EN |
| 11 | Work-unit commits on the feature branch | done | 8 commits on `feat/portfolio-refactor` |
| 12 | Close | done | report delivered with deploy instructions |

## Defects found in review and fixed

| Defect | Fix |
| --- | --- |
| Hero h1 rendered name and role glued (`ReyesBackend`) | the role span is a block again (`styles.css`) |
| Back link and section eyebrow rendered on the same line | back link is a block-level flex container |
| Eyebrow dash drifted to the vertical centre when the label wrapped | `align-items: flex-start` plus a fixed offset on the pseudo-element |
| Mobile header pushed the language toggle onto a third row | toggle moved out of the nav with explicit `order` per breakpoint |
| Four project cards fell into three columns, leaving a hole | project grid minimum raised to 26rem, giving 2x2 |
| Stack groups produced a ragged fourth column | stack grid minimum raised to 19rem, giving 3x2 |
| 621 px terminal capture upscaled past its source resolution | `.figure--compact` caps it at 44rem |
| Bombolab page showed "API reference" in English for an mdBook | new `ui.link.guide` key |
| First project capture sat behind `loading="lazy"` for the LCP | eager with `fetchpriority="high"` |

## Review disposition

| Date | Event | State |
| --- | --- | --- |
| 2026-11-03 | `gentle_review inspect` on target `sha256:0b0ac012…791d9` | `ready`, next transition `review.start`, reason `fresh_target_ready` |
| 2026-11-03 | `review.start` (`baseRef 4e81dd1`, `committedOnly`) | blocked at **preflight**, `code: lens_context_budget_exceeded` |
| 2026-11-03 | Human decision | ship under ordinary repository policy; review in chained slices after the event |

`mutation_outcome: not_started`, so no review authority was created and nothing has to
be
abandoned or repaired. Retrying this exact candidate cannot succeed: the reviewer
evidence is never truncated. Scope that caused it: 21 files, +4159/−219, ~3800 changed
text lines.

**This candidate is unreviewed. There is no review verdict behind it.**

Planned slices for the chained review, each its own transaction:

1. `tools/check_site.py` + `assets/css/styles.css` + `assets/js/*` (contract and design
   system).
2. `index.html` + `assets/img/**` + `assets/cv.pdf`.
3. `proyectos/*.html` + README/robots/sitemap/404 + this document.

## Known limitations

- The reference file `styles.css` was validated for balance and invalid tokens, not by a
  CSS parser; visual review covered 360, 390, 768, 1200 and 1440 px.
- `404.html` is intentionally Spanish-only and therefore excluded from the checker's
  required page list.
- Contrast was reviewed by hand against AA on the dark surface pair; no automated
  audit was run.
