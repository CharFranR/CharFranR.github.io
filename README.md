# charfranr.github.io

Personal portfolio of Oscar Reyes — backend and software architecture on an electronics
foundation. Static site, hand-written, served by GitHub Pages at
https://charfranr.github.io/

## Stack

HTML, one stylesheet, two small scripts. No framework, no build step, no external font,
no CDN. The site renders completely with JavaScript disabled.

## Structure

```
index.html                  Home: pitch, approach, projects, stack, timeline, contact
proyectos/<slug>.html       One case study per project
404.html                    GitHub Pages not-found page
assets/css/styles.css       Design system (tokens, components, responsive, print)
assets/js/i18n.js           English dictionary, valid JSON inside the object body
assets/js/main.js           Language toggle, ?lang= override, footer year
assets/img/                 Favicon and project captures (WebP)
assets/cv.pdf               CV served for download
tools/check_site.py         Deterministic contract checks (see below)
```

## Language model

Spanish is the source of truth and lives in the markup, so crawlers and no-JS visitors get
the real text. English lives in `assets/js/i18n.js` and is applied by `main.js`, which
snapshots the Spanish text on load and restores it when switching back. The choice is
persisted in `localStorage`; `?lang=en` overrides it, which also makes English links
shareable.

Rules when editing copy:

- Every translatable element carries `data-i18n` (text), `data-i18n-content` (meta
  description) or `data-i18n-title`, **and** its Spanish text inline.
- The key name must exist in the English dictionary. Keys are dotted paths, for example
  `home.hero.lead` or `p.milpa.dec1.t`.
- Never put HTML inside a translated string: the swap replaces the whole text content.

## Adding a project page

1. Copy `proyectos/milpa.html` and replace the content. Keep the header, footer, script
   tags, section order and the `01`–`05` eyebrow numbering.
2. Use the `p.<project>.*` key namespace and add the English entries to `i18n.js`.
3. Move the capture into `assets/img/projects/<slug>.webp` and reference it with
   `../assets/img/projects/<slug>.webp`, always with `width`, `height` and a descriptive
   `alt`.
4. Add the card to `index.html`, then link the new page into the bottom project chain.
5. Add the URL to `sitemap.xml`.
6. Add the path to `REQUIRED_PAGES` in `tools/check_site.py`.

## Checks

```bash
python3 tools/check_site.py
```

The script exits non-zero on any of these: missing page metadata, broken relative
links or assets, an external stylesheet or script, a `data-i18n` key missing from the
English dictionary, a translatable element without its Spanish fallback, an unused
dictionary key (warning), and unbalanced or invalid CSS.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

The `?lang=en` override only works over HTTP, not from `file://`.

## Deploy

GitHub Pages serves the default branch directly. Push or merge to `main` and the site is
live within a minute.

## Content rules

Every claim on the site traces to a repository, a live deployment or the CV. Do not add
metrics, roles or features that cannot be opened in a browser and verified.
