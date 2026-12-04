# mog.vision

The website for MOGVISION, an iPhone app by XYK Labs: the landing page, Support, Privacy Policy and Terms of Use.

Built with Next.js (App Router), TypeScript and Tailwind CSS, exported as static HTML and served by GitHub Pages
at https://mog.vision. No analytics, trackers or third-party scripts.

## Develop

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serve out/ locally
```

Node 22 (`.nvmrc`).

## Where things live

| What | Where |
| --- | --- |
| Product facts: prices, App Store link, contact, governing-law state | `src/lib/site.ts` |
| Home page FAQ (also emitted as structured data) | `src/lib/faqs.ts` |
| Support, Privacy and Terms text, in Markdown | `content/legal/*.md` |
| Home page sections and illustrations | `src/components/home/` |
| Colors and type, mirroring the app's navy & stone palette | `src/app/globals.css` |
| Icons and the social image | `src/app/icon.png`, `apple-icon.png`, `opengraph-image.png` |

The app links to `https://mog.vision/privacy` and `https://mog.vision/terms`, so keep those paths.

### Legal placeholders

A `{{TOKEN}}` in `content/legal/*.md` is filled from `src/lib/site.ts` (for example `{{STATE}}` from
`governingLawState`). An unfilled token shows as "pending" in local builds and fails the deploy, so an unfinished
legal page is never published.

### Launch day

Set `appStoreUrl` and `appStoreId` in `src/lib/site.ts`. The "Coming soon" label becomes a download link and the
Safari Smart App Banner turns on. Apple's marketing guidelines ask for the official App Store badge artwork, so
replace the drawn badge in `src/components/AppStoreBadge.tsx` with it at the same time.

## Deploy

Every push to `main` builds and deploys through GitHub Actions (`.github/workflows/deploy.yml`). Pull requests are
linted, type-checked and built (`check.yml`).

One-time setup in the repository's Settings, Pages: set Source to "GitHub Actions" and the custom domain to
`mog.vision`, then tick Enforce HTTPS once the certificate is issued.

DNS at the registrar, for the apex domain:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | hadibuilds.github.io |
