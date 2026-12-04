#!/usr/bin/env python3
"""Builds mog.vision from src/: the landing page plus the Markdown pages (privacy, terms, support).

Each Markdown page becomes <name>/index.html, so it is served at mog.vision/<name>.
Run from the repository root after editing anything in src/:  python3 build.py
Needs the `markdown` package (pip install markdown).
"""
import html
import re
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
YEAR = "2026"
EMAIL = "hi@xyklabs.com"

NAV = [("support", "Support"), ("privacy", "Privacy"), ("terms", "Terms")]


def page(title: str, description: str, body: str, current: str = "") -> str:
    nav = "".join(
        f'<a href="/{slug}"{" aria-current=\"page\"" if slug == current else ""}>{label}</a>' for slug, label in NAV
    )
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(description)}">
<meta name="theme-color" content="#ECE8E0" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#10172B" media="(prefers-color-scheme: dark)">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(description)}">
<meta property="og:image" content="https://mog.vision/assets/og.png">
<meta property="og:url" content="https://mog.vision/{current}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/assets/icon-64.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
<a class="wordmark" href="/">MOGVISION</a>
<nav aria-label="Site">{nav}</nav>
</header>
<main id="main">
{body}
</main>
<footer>
<div><a href="/support">Support</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="mailto:{EMAIL}">{EMAIL}</a></div>
<div>&copy; {YEAR} XYK Labs</div>
</footer>
</body>
</html>
"""


def landing() -> str:
    body = """<section class="hero">
<div class="plate"><img src="/assets/head.png" alt="A glowing 3D head in profile" width="900" height="788"></div>
<h1>Measured, not guessed.</h1>
<p class="lede">Scan your face in 3D with your iPhone. See it as a marble statue, then read it in millimeters and degrees against published research.</p>
<span class="badge">Coming soon to the App Store</span>
</section>
<section class="points" aria-label="What the app does">
<div><h2>A real 3D scan</h2><p>The TrueDepth camera builds a model of your face and head you can turn with a finger, from every angle.</p></div>
<div><h2>Read plainly</h2><p>How your face reads, your best features, your side profile. Each finding shows its measure and the study behind it.</p></div>
<div><h2>Private by design</h2><p>Your scans stay on your iPhone. No account, no upload, no analytics.</p></div>
</section>"""
    return page("MOGVISION, your face measured in 3D", "Scan your face in 3D with your iPhone and read it against published research. Private, on your iPhone.", body)


def document(name: str) -> str:
    text = (SRC / f"{name}.md").read_text()
    title = re.search(r"^# (.+)$", text, re.M).group(1)
    content = markdown.markdown(text, extensions=["tables", "sane_lists"])
    # Bare email addresses become mail links; wide tables scroll on their own.
    content = content.replace(EMAIL, f'<a href="mailto:{EMAIL}">{EMAIL}</a>')
    content = content.replace("<table>", '<div class="table"><table>').replace("</table>", "</table></div>")
    content = re.sub(r"(<p><strong>Effective date:</strong>[^<]*)\n", r"\1<br>\n", content)
    content = re.sub(r"(<strong>Publisher:</strong>[^<]*)\n", r"\1<br>\n", content)
    return page(f"{title} | MOGVISION", f"MOGVISION {title.lower()}.", f'<article class="doc">\n{content}\n</article>', name)


def not_found() -> str:
    body = '<article class="doc"><h1>Page not found</h1><p>That page isn\'t here. Try <a href="/">the home page</a> or <a href="/support">Support</a>.</p></article>'
    return page("Not found | MOGVISION", "Page not found.", body)


def main() -> None:
    (ROOT / "index.html").write_text(landing())
    (ROOT / "404.html").write_text(not_found())
    for slug, _ in NAV:
        out = ROOT / slug
        out.mkdir(exist_ok=True)
        (out / "index.html").write_text(document(slug))
    print("built index.html, 404.html and", ", ".join(f"{s}/index.html" for s, _ in NAV))


if __name__ == "__main__":
    main()
