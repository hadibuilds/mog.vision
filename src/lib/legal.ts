import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Marked, type Tokens } from "marked";
import { site } from "./site";

/**
 * The Support, Privacy and Terms pages are written in Markdown under content/legal, so the words can be
 * edited without touching code. They are read and rendered at build time; nothing runs in the browser.
 */
export type LegalSlug = "privacy" | "terms" | "support";

export interface LegalDocument {
  title: string;
  /** "Effective date", "Publisher" and "Contact" lines from the top of the file. */
  facts: Array<{ label: string; value: string }>;
  html: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "legal");

/**
 * Values substituted for {{TOKEN}} placeholders. A token without a value renders as a visible "pending" mark in
 * local and preview builds, and fails a release build (SITE_RELEASE=1, set by the deploy workflow), so an
 * unfinished legal page can never be published.
 */
const tokens: Record<string, string | null> = {
  STATE: site.governingLawState,
};

function resolveTokens(markdown: string, slug: LegalSlug) {
  const pending: string[] = [];
  const text = markdown.replace(/\{\{([A-Z_]+)\}\}/g, (_, name: string) => {
    const value = tokens[name];
    if (value) return value;
    pending.push(name);
    return `<mark>${name.toLowerCase().replace(/_/g, " ")} pending</mark>`;
  });
  if (pending.length > 0 && process.env.SITE_RELEASE === "1") {
    throw new Error(`content/legal/${slug}.md has unresolved placeholders: ${pending.join(", ")}. Set them in src/lib/site.ts.`);
  }
  return text;
}

const markdown = new Marked({
  gfm: true,
  // The address blocks ("XYK LLC" over the email) rely on single line breaks.
  breaks: true,
  renderer: {
    // Wide tables scroll inside their own box instead of widening the page on a phone.
    table(token: Tokens.Table) {
      const head = token.header.map((cell) => `<th scope="col">${this.parser.parseInline(cell.tokens)}</th>`).join("");
      const rows = token.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join("")}</tr>`)
        .join("");
      return `<div class="table-scroll"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    },
  },
});

const FACT_LINE = /^\*\*(Effective date|Publisher|Contact):\*\*\s*(.+)$/;

export async function loadLegalDocument(slug: LegalSlug): Promise<LegalDocument> {
  const source = resolveTokens(await readFile(path.join(CONTENT_DIR, `${slug}.md`), "utf8"), slug);
  const lines = source.split("\n");

  const titleIndex = lines.findIndex((line) => line.startsWith("# "));
  if (titleIndex === -1) throw new Error(`content/legal/${slug}.md needs a "# Title" line.`);
  const title = lines[titleIndex].slice(2).trim();

  const facts: LegalDocument["facts"] = [];
  const body = lines.filter((line, index) => {
    if (index === titleIndex) return false;
    const fact = line.trim().match(FACT_LINE);
    if (fact) facts.push({ label: fact[1], value: fact[2] });
    return !fact;
  });

  return { title, facts, html: await markdown.parse(body.join("\n")) };
}
