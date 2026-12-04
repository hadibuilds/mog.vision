import Link from "next/link";
import { site } from "@/lib/site";

/** The letter-spaced MOGVISION wordmark, as on the app's launch screen. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={`text-[13px] font-semibold tracking-[0.28em] text-current no-underline ${className}`}
    >
      {site.name}
    </Link>
  );
}
