/**
 * Product facts in one place. Every page, the structured data and the sitemap read from here,
 * so a price or a link changes once. Keep it in step with the app and App Store Connect.
 */
export const site = {
  name: "MOGVISION",
  url: "https://mog.vision",
  tagline: "Measured, not guessed.",
  slogan: "All angles matter.",
  description:
    "MOGVISION scans your face and head in 3D with your iPhone's TrueDepth camera, then reads it in millimeters and degrees against published research. Everything stays on your iPhone.",

  company: "XYK Labs",
  legalName: "XYK LLC",
  companyUrl: "https://xyklabs.com",
  supportEmail: "hi@xyklabs.com",

  /** Set both once the app is live. Until then the site shows "Coming soon to the App Store". */
  appStoreUrl: null as string | null,
  appStoreId: null as string | null,

  /** The state whose law governs the Terms of Use. The deploy refuses to publish while it is null. */
  governingLawState: "Washington" as string | null,

  requirements: "An iPhone with Face ID running iOS 17 or later",

  /** Consumables com.xyklabs.mogvision3d.scan, .scan5 and .scan10. Prices in USD. */
  creditPacks: [
    { credits: 1, price: 4.99 },
    { credits: 5, price: 14.99 },
    { credits: 10, price: 25.0 },
  ],
} as const;

export const formatUsd = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export function absoluteUrl(path = "/") {
  if (path === "/" || path === "") return `${site.url}/`;
  const clean = path.replace(/^\/+|\/+$/g, "");
  return `${site.url}/${clean}/`;
}

/** The marketing site's own pages, for navigation and the sitemap. */
export const pages = [
  { path: "/", title: "Home", priority: 1, changeFrequency: "monthly" },
  { path: "/support", title: "Support", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", title: "Privacy Policy", priority: 0.4, changeFrequency: "yearly" },
  { path: "/terms", title: "Terms of Use", priority: 0.3, changeFrequency: "yearly" },
] as const;
