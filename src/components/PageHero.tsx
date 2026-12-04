import type { ReactNode } from "react";

/**
 * The header of every long-form page: an eyebrow, one large h1, an optional intro and a row of fact pills
 * ("Effective December 4, 2026"), over a faint measuring grid that fades out from the top left.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  meta = [],
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  meta?: ReactNode[];
}) {
  return (
    <header className="relative isolate overflow-hidden px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:pt-20">
      <div
        aria-hidden="true"
        className="measure-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-40 -top-48 -z-10 h-[480px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(67_56_202/0.10),transparent)]"
      />
      <div className="mx-auto max-w-[760px]">
        <p className="eyebrow mb-6 flex items-center gap-2.5 text-ink-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="text-[2.5rem] font-light leading-[1.04] tracking-[-0.03em] sm:text-[3.25rem]">{title}</h1>
        {intro ? <div className="mt-6 max-w-[40rem] text-lede text-ink-2">{intro}</div> : null}
        {meta.length > 0 ? (
          <ul className="mt-8 flex flex-wrap items-center gap-2.5">
            {meta.map((item, index) => (
              <li
                key={index}
                className="inline-flex items-center rounded-full bg-card/80 px-3.5 py-1.5 font-mono text-[12px] font-medium tracking-[0.02em] text-ink-2 ring-1 ring-hairline backdrop-blur"
              >
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </header>
  );
}
