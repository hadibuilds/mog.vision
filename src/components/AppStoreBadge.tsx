import { site } from "@/lib/site";

function AppleGlyph({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.54c-.03-2.73 2.23-4.04 2.33-4.1-1.27-1.86-3.25-2.11-3.95-2.14-1.68-.17-3.28.99-4.13.99-.86 0-2.17-.97-3.57-.94-1.83.03-3.53 1.07-4.47 2.71-1.91 3.31-.49 8.2 1.37 10.88.91 1.31 1.99 2.79 3.4 2.73 1.37-.05 1.88-.88 3.53-.88 1.65 0 2.11.88 3.55.85 1.47-.02 2.4-1.33 3.3-2.65 1.04-1.52 1.47-3 1.49-3.07-.03-.01-2.86-1.1-2.89-4.38zM14.34 4.53c.75-.91 1.26-2.18 1.12-3.44-1.08.04-2.39.72-3.17 1.63-.69.8-1.3 2.09-1.14 3.33 1.21.09 2.44-.61 3.19-1.52z" />
    </svg>
  );
}

/**
 * The download call to action. Until `site.appStoreUrl` is set it renders as a quiet "Coming soon" label rather
 * than a link, so the site never points at a listing that does not exist yet.
 * When the app goes live, Apple's marketing guidelines ask for the official badge artwork; swap it in here.
 */
export default function AppStoreBadge({ tone = "light" }: { tone?: "light" | "dark" }) {
  const colors =
    tone === "light" ? "bg-stone text-navy ring-stone/0" : "bg-navy text-stone ring-navy/0 dark:bg-stone dark:text-navy";
  const shape = `inline-flex h-14 items-center gap-3 rounded-full pl-5 pr-6 ring-1 ${colors}`;

  if (!site.appStoreUrl) {
    return (
      <p className={shape}>
        <AppleGlyph className="h-6 w-6" />
        <span className="text-left leading-none">
          <span className="block text-[11px] font-medium opacity-70">Coming soon to the</span>
          <span className="mt-0.5 block text-[17px] font-semibold tracking-[-0.01em]">App Store</span>
        </span>
      </p>
    );
  }

  return (
    <a
      href={site.appStoreUrl}
      className={`${shape} transition duration-200 ease-[var(--ease-standard)] hover:-translate-y-0.5 active:translate-y-0`}
    >
      <AppleGlyph className="h-6 w-6" />
      <span className="text-left leading-none">
        <span className="block text-[11px] font-medium opacity-70">Download on the</span>
        <span className="mt-0.5 block text-[17px] font-semibold tracking-[-0.01em]">App Store</span>
      </span>
    </a>
  );
}
