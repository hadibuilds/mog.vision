import type { ReactNode } from "react";

/** The page's content column: 16px gutters on a phone, 24px from tablet up. */
export default function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1120px] px-4 sm:px-6 ${className}`}>{children}</div>;
}
