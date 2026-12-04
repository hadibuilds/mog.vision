import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import AppStoreBadge from "@/components/AppStoreBadge";
import Container from "@/components/Container";
import { faqs } from "@/lib/faqs";
import { formatUsd, site } from "@/lib/site";
import { MeasureFigure, PopulationFigure, PosterFigure, ProfileReading, SculptFigure } from "./Figures";

function SectionHeading({ eyebrow, title, lede }: { eyebrow: string; title: ReactNode; lede?: ReactNode }) {
  return (
    <div className="max-w-[640px]">
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="mt-4 text-headline font-light">{title}</h2>
      {lede && <p className="mt-5 text-lede text-ink-2">{lede}</p>}
    </div>
  );
}

/* ------------------------------------------------------------ hero */

const promises = ["No account", "No upload", "Stays on your iPhone"];

export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden border-b border-hairline bg-navy text-stone"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 top-1/2 -z-10 h-[720px] w-[720px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(67_56_202/0.45),transparent)] lg:right-0"
      />
      <Container className="grid items-center gap-10 pb-6 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:py-24">
        <div className="text-center lg:text-left">
          <p className="eyebrow text-gold-bright">3D face scanner for iPhone</p>
          <h1 id="hero-title" className="mt-5 text-display font-extralight">
            {site.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-[34rem] text-lede text-stone/70 lg:mx-0">
            Scan your face and head in 3D with the TrueDepth camera. See it as a statue you can turn with a finger,
            then read it in millimeters and degrees against published research.
          </p>
          <div className="mt-9 flex justify-center lg:justify-start">
            <AppStoreBadge tone="light" />
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-stone/65 lg:justify-start">
            {promises.map((text) => (
              <li key={text} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-bright" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <Image
            src="/images/head.png"
            alt="A glowing 3D head in profile"
            width={1000}
            height={875}
            priority
            className="h-auto w-full [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
          />
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ how it works */

const steps = [
  {
    title: "Scan",
    body: "Hold your iPhone at eye level. A voice guide checks the light, the distance and your expression, then captures the front of your face.",
  },
  {
    title: "Turn",
    body: "Turn your head slowly left, right and chin up. The TrueDepth camera fuses every angle into a colored 3D model of your face and head.",
  },
  {
    title: "Read",
    body: "Your report reads the model plainly. Each finding shows its measure, the range it is read against and the study behind it.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 py-24 sm:py-32" aria-labelledby="how-title">
      <Container>
        <SectionHeading eyebrow="How it works" title={<span id="how-title">One scan, about a minute.</span>} />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-hairline sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-card p-7 sm:p-8">
              <p className="text-[13px] font-medium tabular-nums text-accent">0{index + 1}</p>
              <h3 className="mt-8 text-[22px] font-normal tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ features */

function FeatureCard({
  title,
  body,
  figure,
  className = "",
}: {
  title: string;
  body: string;
  figure: ReactNode;
  className?: string;
}) {
  return (
    <article className={`flex flex-col gap-7 rounded-[var(--radius-card)] bg-card p-6 shadow-card sm:p-8 ${className}`}>
      <div>
        <h3 className="text-[22px] font-normal tracking-[-0.01em]">{title}</h3>
        <p className="mt-2.5 max-w-[30rem] text-[15px] leading-relaxed text-ink-2">{body}</p>
      </div>
      <div className="mt-auto">{figure}</div>
    </article>
  );
}

const reportMoments = [
  "How your face reads",
  "Your best features",
  "What holds it back",
  "What people see first",
  "Your side profile",
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 pb-24 sm:pb-32" aria-labelledby="features-title">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title={<span id="features-title">Your face, from all angles.</span>}
          lede="A flat photo changes with the lens, the light and the tilt of your head. A 3D scan measures the shape itself."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          <article className="grid gap-8 rounded-[var(--radius-card)] bg-card p-6 shadow-card sm:p-8 lg:col-span-6 lg:grid-cols-[1fr_minmax(0,380px)] lg:gap-14 lg:p-12">
            <div className="flex flex-col">
              <p className="eyebrow text-accent">The report</p>
              <h3 className="mt-4 text-[clamp(1.75rem,3.2vw,2.5rem)] font-light leading-[1.1] tracking-[-0.025em]">
                Read plainly, and every line traces to a number.
              </h3>
              <p className="mt-5 max-w-[34rem] text-[16px] leading-relaxed text-ink-2">
                Your report opens as a short story told on your own scan, then every measure has its own page: the
                reading drawn on your face, the range it is read against, and the study it comes from.
              </p>
              <ol className="mt-8 divide-y divide-hairline border-y border-hairline">
                {reportMoments.map((moment, index) => (
                  <li key={moment} className="flex items-baseline gap-3 py-3">
                    <span className="w-5 text-[12px] tabular-nums text-ink-3">{index + 1}</span>
                    <span className="text-[15px]">{moment}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[var(--radius-card)] bg-raised p-5 sm:p-6">
              <ProfileReading />
            </div>
          </article>

          <FeatureCard
            className="lg:col-span-3"
            title="Measure any two points"
            body="Place two points anywhere on your own model and read the distance between them, in millimeters."
            figure={
              <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-inner)]">
                <MeasureFigure />
              </div>
            }
          />
          <FeatureCard
            className="lg:col-span-3"
            title="Against real people"
            body="Readings are placed against published measurements of people of your sex and background, so you see where you fall, not a guess."
            figure={<PopulationFigure />}
          />
          <FeatureCard
            className="lg:col-span-2"
            title="Sculpt, as a simulation"
            body="Try changes to the nose and lips on your own scan, from every angle. A simulation, not a prediction."
            figure={<SculptFigure />}
          />
          <FeatureCard
            className="lg:col-span-2"
            title="Your signal"
            body="A short read of how your features work together, written on your iPhone by Apple Intelligence. Nothing is sent anywhere."
            figure={
              <figure className="rounded-[var(--radius-inner)] bg-ground p-5">
                <p className="eyebrow text-ink-2">Your signal</p>
                <blockquote className="mt-4 text-[17px] font-light leading-snug">
                  &ldquo;Strong brows and wide-set eyes carry the first glance. The profile is straight and calm.&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-[12px] text-ink-3">Example. Written on device.</figcaption>
              </figure>
            }
          />
          <FeatureCard
            className="lg:col-span-2"
            title="A poster worth sharing"
            body="Share your head as a statue on navy, made for a story. Candid findings stay inside the app."
            figure={<PosterFigure />}
          />
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ privacy */

const privacyPoints = [
  { title: "No account", body: "You never sign up or sign in." },
  { title: "No upload", body: "Scans, photos, models and reports are made and kept on your iPhone." },
  { title: "No tracking", body: "No analytics, no ads, no third-party code. This website has none either." },
  { title: "Data Not Collected", body: "The label on the App Store, because we collect nothing at all." },
];

export function Privacy() {
  return (
    <section id="private" className="scroll-mt-16 bg-deep py-24 text-stone sm:py-32" aria-labelledby="private-title">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow text-gold-bright">Private by design</p>
            <h2 id="private-title" className="mt-4 text-headline font-light">
              Your face stays on your iPhone.
            </h2>
            <p className="mt-5 max-w-[30rem] text-lede text-stone/70">
              There is no server to send it to. We built it so that we cannot see your scans, even if we wanted to.
            </p>
            <Link
              href="/privacy"
              className="mt-8 inline-block text-[15px] text-gold-bright underline decoration-gold-bright/40 underline-offset-4 hover:decoration-gold-bright"
            >
              Read the privacy policy
            </Link>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-[var(--radius-card)] bg-stone/12 sm:grid-cols-2">
            {privacyPoints.map((point) => (
              <li key={point.title} className="bg-navy-card p-7">
                <h3 className="text-[18px] font-normal">{point.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone/65">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ pricing */

const freeItems = ["Unlimited scans", "Your 3D model and statue", "A preview of your report", "Sculpt, to try"];
const unlockItems = ["The full report and every measure", "Measuring by hand", "Saved sculpts", "Export"];

export function Pricing() {
  const [single] = site.creditPacks;
  return (
    <section id="pricing" className="scroll-mt-16 py-24 sm:py-32" aria-labelledby="pricing-title">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title={<span id="pricing-title">Scan for free. Unlock the scans you keep.</span>}
          lede="One credit unlocks one scan's full report and tools for good. No subscription. Credits never expire and follow your iCloud account to a new iPhone."
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
          <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-hairline sm:grid-cols-2 lg:grid-cols-1">
            <PlanList title="Free" items={freeItems} />
            <PlanList title="With a credit" items={unlockItems} />
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {site.creditPacks.map((pack) => {
              const perScan = pack.price / pack.credits;
              const saving = Math.round((1 - perScan / single.price) * 100);
              return (
                <li key={pack.credits} className="flex flex-col rounded-[var(--radius-card)] bg-card p-7 shadow-card">
                  <p className="text-[15px] text-ink-2">{pack.credits === 1 ? "1 scan" : `${pack.credits} scans`}</p>
                  <p className="mt-6 text-[44px] font-extralight leading-none tracking-tight tabular-nums">
                    {formatUsd(pack.price)}
                  </p>
                  <p className="mt-3 text-[13px] tabular-nums text-ink-2">
                    {pack.credits === 1 ? "One-time" : `${formatUsd(perScan)} a scan`}
                  </p>
                  {saving > 0 && <p className="mt-auto pt-6 text-[13px] font-semibold text-accent">Save {saving}%</p>}
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-6 text-[13px] text-ink-3">Prices in US dollars. The App Store shows the price in your currency.</p>
      </Container>
    </section>
  );
}

function PlanList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-card p-7">
      <h3 className="eyebrow text-ink-2">{title}</h3>
      <ul className="mt-5 space-y-2.5 text-[15px]">
        {items.map((item) => (
          <li key={item} className="flex items-baseline gap-3">
            <span className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-accent" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------ questions */

export function Questions() {
  return (
    <section id="faq" className="scroll-mt-16 pb-24 sm:pb-32" aria-labelledby="faq-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <SectionHeading eyebrow="Questions" title={<span id="faq-title">Good to know.</span>} />
        <div className="border-t border-hairline">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-hairline">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="relative h-3 w-3 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-[40rem] pb-6 text-[15px] leading-relaxed text-ink-2">{faq.answer}</p>
            </details>
          ))}
          <p className="pt-6 text-[15px] text-ink-2">
            Something else?{" "}
            <Link href="/support" className="text-accent underline underline-offset-4">
              Visit support
            </Link>{" "}
            or write to{" "}
            <a href={`mailto:${site.supportEmail}`} className="text-accent underline underline-offset-4">
              {site.supportEmail}
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ closing */

export function Closing() {
  return (
    <section className="pb-24 sm:pb-32" aria-labelledby="closing-title">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-navy px-6 py-16 text-center text-stone ring-1 ring-hairline sm:py-24">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-full -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(67_56_202/0.5),transparent)]"
          />
          <h2 id="closing-title" className="text-headline font-extralight">
            {site.slogan}
          </h2>
          <p className="mx-auto mt-5 max-w-[30rem] text-lede text-stone/70">{site.requirements}.</p>
          <div className="mt-9 flex justify-center">
            <AppStoreBadge tone="light" />
          </div>
        </div>
      </Container>
    </section>
  );
}
