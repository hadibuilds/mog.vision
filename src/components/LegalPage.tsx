import type { LegalDocument } from "@/lib/legal";
import Container from "./Container";

/** A long-form page (Support, Privacy, Terms) rendered from content/legal. */
export default function LegalPage({ document, eyebrow }: { document: LegalDocument; eyebrow: string }) {
  return (
    <main id="main">
      <Container className="max-w-[760px] pb-24 pt-14 sm:pt-20">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h1 className="mt-4 text-headline font-light">{document.title}</h1>
        {document.facts.length > 0 && (
          <dl className="mt-8 grid gap-x-8 gap-y-3 border-y border-hairline py-5 text-[14px] sm:grid-cols-3">
            {document.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-ink-3">{fact.label}</dt>
                <dd className="mt-0.5">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <article className="prose-doc mt-10" dangerouslySetInnerHTML={{ __html: document.html }} />
      </Container>
    </main>
  );
}
