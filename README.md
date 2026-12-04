# mog.vision

The website for MOGVISION, an iPhone app by XYK Labs: a landing page, Support, Privacy and Terms.
Plain HTML and CSS, no scripts, no trackers, served by GitHub Pages at https://mog.vision.

## Editing

The pages' words live in `src/` as Markdown (`privacy.md`, `terms.md`, `support.md`); the landing page is in
`build.py`. After a change, rebuild and commit the generated HTML:

```sh
pip install markdown
python3 build.py
```

Each Markdown page is written to `<name>/index.html`, so it is served at `mog.vision/<name>`.
The app links to `/privacy` and `/terms` (`MOGVISION3D/App/LegalLinks.swift`), so keep those paths.

## Hosting

GitHub Pages from the `main` branch, root folder, custom domain `mog.vision` (the `CNAME` file).
