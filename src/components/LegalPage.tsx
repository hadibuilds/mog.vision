import type { LegalDocument } from "@/lib/legal";
import PageHero from "./PageHero";

/** A long-form page (Support, Privacy, Terms) rendered from content/legal. */
export default function LegalPage({
  document,
  eyebrow,
  numbered = false,
}: {
  document: LegalDocument;
  eyebrow: string;
  /** Number the sections ("1. The short version"), as legal documents are usually cited by section. */
  numbered?: boolean;
}) {
  const meta = document.facts.map((fact) => (fact.label === "Effective date" ? `Effective ${fact.value}` : fact.value));
  return (
    <main id="main">
      <PageHero eyebrow={eyebrow} title={document.title} meta={meta} />
      <div className="px-4 pb-24 sm:px-6 lg:pb-32">
        <article
          className={`prose-doc mx-auto max-w-[760px] [overflow-wrap:anywhere] sm:[overflow-wrap:normal] ${numbered ? "prose-doc-numbered" : ""}`}
          dangerouslySetInnerHTML={{ __html: document.html }}
        />
      </div>
    </main>
  );
}
