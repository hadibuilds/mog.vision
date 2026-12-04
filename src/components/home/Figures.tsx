/**
 * Illustrations of the app's screens, drawn in HTML and SVG on the brand head (Branding/hero-head.png) rather than
 * screenshots, so no real person's scan is published. Values are examples of the kind of reading the app shows.
 *
 * Landmarks on /images/head.png (1000 x 875): glabella (800, 350), nose tip (868, 516), subnasale (830, 551),
 * chin (805, 717).
 */

const HEAD = { src: "/images/head.png", width: 1000, height: 875 };

const point = { glabella: [800, 350], noseTip: [868, 516], subnasale: [830, 551], chin: [805, 717] } as const;

/** The brand head on the navy figure ground, cropped by `viewBox`, with overlay marks drawn in the same space. */
function HeadFigure({
  viewBox,
  label,
  children,
  className = "",
}: {
  viewBox: string;
  label: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className={`block h-full w-full ${className}`}>
      <rect x="-2000" y="-2000" width="5000" height="5000" fill="var(--color-navy)" />
      <image href={HEAD.src} width={HEAD.width} height={HEAD.height} />
      {children}
    </svg>
  );
}

function Dot({ at, r = 9 }: { at: readonly [number, number]; r?: number }) {
  return <circle cx={at[0]} cy={at[1]} r={r} fill="var(--color-gold-bright)" stroke="var(--color-navy)" strokeWidth={3} />;
}

/** A measure page: the profile angle drawn on the head, its value, and where it sits in a published range. */
export function ProfileReading() {
  return (
    <div className="flex h-full flex-col">
      <p className="eyebrow text-center text-ink-2">Profile curve</p>
      <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-[var(--radius-inner)]">
        <HeadFigure viewBox="320 260 693 520" label="Illustration of the profile curve measured on a 3D head">
          <polyline
            points={`${point.glabella} ${point.subnasale} ${point.chin}`}
            fill="none"
            stroke="var(--color-gold-bright)"
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <Dot at={point.glabella} />
          <Dot at={point.subnasale} />
          <Dot at={point.chin} />
        </HeadFigure>
        <p className="absolute bottom-3 left-4 text-[44px] font-extralight leading-none tracking-tight text-stone tabular-nums">
          13°
        </p>
      </div>
      <p className="mt-4 text-[14px] text-ink-2">How straight your side profile is.</p>
      <div className="mt-4 rounded-[var(--radius-inner)] bg-ground p-4">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow text-ink-3">Published range</p>
          <p className="text-[13px] font-semibold text-accent">In range</p>
        </div>
        <div className="relative mt-5 h-1 rounded-full bg-hairline" aria-hidden="true">
          <div className="absolute inset-y-0 left-[22%] right-[38%] rounded-full bg-accent/45" />
          <div className="absolute top-1/2 left-[44%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-2 ring-card" />
        </div>
        <div className="mt-3 flex justify-between text-[12px] tabular-nums text-ink-2">
          <span>Range 9.4°–15.6°</span>
          <span className="font-semibold text-ink">You 13.1°</span>
        </div>
      </div>
    </div>
  );
}

/** The ruler: two points placed on the model and the distance between them. */
export function MeasureFigure() {
  const [x1, y1] = point.noseTip;
  const [x2, y2] = point.chin;
  return (
    <HeadFigure viewBox="500 380 480 360" label="Illustration of measuring between two points on a 3D head">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-gold-bright)" strokeWidth={3} strokeDasharray="10 8" />
      <Dot at={point.noseTip} r={10} />
      <Dot at={point.chin} r={10} />
      <g transform="translate(842 600)">
        <rect x="0" y="-26" width="104" height="44" rx="22" fill="var(--color-stone)" />
        <text x="52" y="4" textAnchor="middle" fontSize="20" fontWeight="600" fill="var(--color-navy)">
          41.8 mm
        </text>
      </g>
    </HeadFigure>
  );
}

const sculptRows = [
  { label: "Bridge", value: 0.38 },
  { label: "Tip", value: 0.62 },
  { label: "Lips", value: 0.5 },
];

/** Sculpt's sliders, labeled as a simulation as they are in the app. */
export function SculptFigure() {
  return (
    <div className="rounded-[var(--radius-inner)] bg-ground p-5">
      <div className="flex items-center justify-between">
        <p className="eyebrow text-ink-2">Sculpt</p>
        <p className="rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-ink-2 uppercase ring-1 ring-hairline">
          Simulation
        </p>
      </div>
      <ul className="mt-5 space-y-5">
        {sculptRows.map((row) => (
          <li key={row.label}>
            <p className="text-[13px] text-ink-2">{row.label}</p>
            <div className="relative mt-2.5 h-1 rounded-full bg-hairline" aria-hidden="true">
              <div className="absolute inset-y-0 left-0 rounded-full bg-ink" style={{ width: `${row.value * 100}%` }} />
              <div
                className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-card shadow-card ring-1 ring-hairline"
                style={{ left: `${row.value * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A reading against the population: the two measures that make it, and where the value falls on the curve. */
export function PopulationFigure() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="rounded-[var(--radius-inner)] bg-ground px-4 py-3">
          <p className="text-[12px] text-ink-2">Nose width</p>
          <p className="mt-0.5 text-[20px] font-light tabular-nums">36 mm</p>
        </div>
        <span className="text-ink-3" aria-hidden="true">
          :
        </span>
        <div className="rounded-[var(--radius-inner)] bg-ground px-4 py-3">
          <p className="text-[12px] text-ink-2">Nose height</p>
          <p className="mt-0.5 text-[20px] font-light tabular-nums">58 mm</p>
        </div>
      </div>
      <div className="rounded-[var(--radius-inner)] bg-ground px-4 pb-3 pt-4">
        <p className="text-[32px] font-extralight leading-none tabular-nums">62%</p>
        <svg viewBox="0 0 300 90" className="mt-3 w-full" aria-hidden="true">
          <path
            d="M0 86 C 60 86, 100 14, 150 14 S 240 86, 300 86"
            fill="color-mix(in srgb, var(--accent) 18%, transparent)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <line x1="118" y1="22" x2="118" y2="88" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="118" cy="88" r="3.5" fill="var(--ink)" />
        </svg>
        <div className="mt-1 flex justify-between text-[11px] text-ink-2">
          <span>Narrower</span>
          <span>Wider</span>
        </div>
      </div>
    </div>
  );
}

/** The shareable poster: the statue on solid navy, inset on a stone page (the app's approved share look). */
export function PosterFigure() {
  return (
    <div className="rounded-[var(--radius-inner)] bg-stone p-6">
      <div className="mx-auto max-w-[220px] overflow-hidden rounded-[22px] bg-navy shadow-float">
        <div className="aspect-[4/5]">
          <HeadFigure viewBox="160 40 760 835" label="Illustration of a shareable poster with a 3D head" />
        </div>
        <div className="px-4 pb-4 pt-1 text-center">
          <p className="text-[10px] font-semibold tracking-[0.3em] text-stone">MOGVISION</p>
        </div>
      </div>
    </div>
  );
}
