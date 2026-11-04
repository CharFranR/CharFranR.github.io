#!/usr/bin/env python3
"""Deterministic contract checks for this static site.

Run: python3 tools/check_site.py

Checks
  1. Every page has lang, a filled <title> and a filled meta description.
  2. Every relative href/src resolves to a file that exists.
  3. Every data-i18n* key used in markup exists in every dictionary language.
  4. Every translatable element carries the Spanish text inline (no-JS fallback).
  5. No page loads an external stylesheet or script (site must render offline).
  6. The stylesheet has balanced braces and none of the known invalid tokens.

Exit code 0 means the site satisfies the contract; 1 lists every failure.
"""

from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
I18N_FILE = ROOT / "assets" / "js" / "i18n.js"
CSS_FILE = ROOT / "assets" / "css" / "styles.css"
REQUIRED_PAGES = [
    "index.html",
    "proyectos/milpa.html",
    "proyectos/biogestor.html",
    "proyectos/bombolab.html",
    "proyectos/docker-lens.html",
]
I18N_ATTRS = ("data-i18n", "data-i18n-content", "data-i18n-title")
INVALID_CSS_TOKENS = ("transaprent", "backgroudn", "positon:", "widht:", "heigth:")
EXTERNAL = re.compile(r"^(?:https?:)?//", re.IGNORECASE)
SCHEME = re.compile(r"^[a-z][a-z0-9+.-]*:", re.IGNORECASE)


class Collector(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.elements: list[tuple[str, dict[str, str]]] = []
        self.title_text = ""
        self._in_title = False
        self.translatable: list[tuple[str, str, str]] = []
        self._captures: list[dict] = []

    def _open_capture(self, attrs, tag):
        return {
            "key": attrs.get("data-i18n"),
            "tag": tag,
            "depth": 1,
            "text": "",
        }

    def handle_starttag(self, tag, attrs):
        clean = {k: (v or "") for k, v in attrs}
        self.elements.append((tag, clean))
        if tag == "title":
            self._in_title = True
        for capture in self._captures:
            capture["depth"] += 1
        if clean.get("data-i18n"):
            self._captures.append(self._open_capture(clean, tag))

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        for capture in list(self._captures):
            capture["depth"] -= 1
            if capture["depth"] == 0:
                self.translatable.append((capture["key"], capture["tag"], capture["text"]))
                self._captures.remove(capture)

    def handle_data(self, data):
        if self._in_title:
            self.title_text += data
        for capture in self._captures:
            capture["text"] += data


def find_attr(elements, tag, attr, value=None):
    hits = []
    for t, attrs in elements:
        if t != tag or attr not in attrs:
            continue
        if value is not None and attrs.get(attr) != value:
            continue
        hits.append(attrs)
    return hits


def load_i18n(failures):
    if not I18N_FILE.exists():
        failures.append(f"missing {I18N_FILE.relative_to(ROOT)}")
        return {}
    raw = I18N_FILE.read_text(encoding="utf-8")
    start, end = raw.find("{"), raw.rfind("}")
    if start == -1 or end == -1:
        failures.append("i18n.js does not contain a JSON object")
        return {}
    try:
        return json.loads(raw[start : end + 1])
    except json.JSONDecodeError as exc:
        failures.append(f"i18n.js is not valid JSON: {exc}")
        return {}


def flatten(obj, prefix=""):
    out = {}
    for key, value in obj.items():
        full = f"{prefix}.{key}" if prefix else key
        if isinstance(value, dict):
            out.update(flatten(value, full))
        else:
            out[full] = value
    return out


def check_pages(failures, warnings):
    used_keys = set()
    for rel in REQUIRED_PAGES:
        path = ROOT / rel
        if not path.exists():
            failures.append(f"{rel}: required page is missing")
            continue

        parser = Collector()
        parser.feed(path.read_text(encoding="utf-8"))
        elements = parser.elements

        if find_attr(elements, "html", "lang"):
            pass
        else:
            failures.append(f"{rel}: <html> has no lang attribute")

        titles = [attrs for tag, attrs in elements if tag == "title"]
        if not titles:
            failures.append(f"{rel}: no <title>")
        elif not parser.title_text.strip():
            failures.append(f"{rel}: <title> is empty (Spanish text is the no-JS fallback)")

        metas = [a for a in find_attr(elements, "meta", "name") if a.get("name") == "description"]
        if not metas:
            failures.append(f"{rel}: no <meta name=\"description\">")
        else:
            for attrs in metas:
                if not attrs.get("content", "").strip():
                    failures.append(f"{rel}: meta description is empty")
                if not attrs.get("data-i18n-content"):
                    failures.append(f"{rel}: meta description is not translatable (data-i18n-content)")

        for key, tag, text in parser.translatable:
            if not text.strip():
                failures.append(f"{rel}: <{tag} data-i18n=\"{key}\"> has no inline Spanish text")

        for tag, attrs in elements:
            for key in I18N_ATTRS:
                if key in attrs:
                    used_keys.add(attrs[key])

            if tag in ("script", "link"):
                url = attrs.get("src") or attrs.get("href") or ""
                rel_attr = attrs.get("rel", "")
                if tag == "link" and rel_attr != "stylesheet":
                    continue
                if EXTERNAL.match(url) or SCHEME.match(url):
                    failures.append(f"{rel}: external asset is not allowed -> {url}")

            for attr in ("href", "src"):
                url = attrs.get(attr)
                if not url or url.startswith("#") or EXTERNAL.match(url) or SCHEME.match(url):
                    continue
                target = (path.parent / url.split("#")[0].split("?")[0]).resolve()
                if not target.exists():
                    failures.append(f"{rel}: broken {attr} -> {url}")
    return used_keys


def check_i18n(dictionaries, used_keys, failures, warnings):
    if not dictionaries:
        return

    for lang, tree in dictionaries.items():
        if lang == "es":
            warnings.append("i18n: 'es' lives in the markup; drop it from the dictionary")
            continue
        flat = flatten(tree)
        for key, value in flat.items():
            if not str(value).strip():
                failures.append(f"i18n: '{key}' is empty in {lang}")
        for key in sorted(used_keys - set(flat)):
            failures.append(f"i18n[{lang}]: markup uses '{key}' but the dictionary does not define it")
        for key in sorted(set(flat) - used_keys):
            warnings.append(f"i18n[{lang}]: '{key}' is defined but never used in markup")


def check_css(failures):
    if not CSS_FILE.exists():
        failures.append("missing assets/css/styles.css")
        return
    css = CSS_FILE.read_text(encoding="utf-8")
    if css.count("{") != css.count("}"):
        failures.append(f"styles.css: unbalanced braces ({css.count('{')} '{{' vs {css.count('}')} '}}')")
    lowered = css.lower()
    for token in INVALID_CSS_TOKENS:
        if token in lowered:
            failures.append(f"styles.css: invalid token '{token}'")


def main() -> int:
    failures: list[str] = []
    warnings: list[str] = []

    dictionaries = load_i18n(failures)
    used_keys = check_pages(failures, warnings)
    if dictionaries:
        check_i18n(dictionaries, used_keys, failures, warnings)
    check_css(failures)

    for warning in warnings:
        print(f"WARN  {warning}")
    for failure in failures:
        print(f"FAIL  {failure}")

    if failures:
        print(f"\n{len(failures)} failure(s), {len(warnings)} warning(s)")
        return 1
    print(f"\nOK — {len(REQUIRED_PAGES)} pages, no failures, {len(warnings)} warning(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
