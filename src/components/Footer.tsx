import Link from "next/link";
import { site } from "@/lib/site";
import Container from "./Container";
import Wordmark from "./Wordmark";

const links = [
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Wordmark />
          <p className="mt-3 text-[14px] text-ink-2">{site.slogan}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[14px]">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-2 transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.supportEmail}`} className="text-ink-2 transition-colors hover:text-ink">
                {site.supportEmail}
              </a>
            </li>
          </ul>
        </nav>
      </Container>
      <Container className="pb-10 text-[13px] text-ink-3">
        &copy; {new Date().getFullYear()} {site.legalName}. {site.name} is made by {site.company}.
      </Container>
    </footer>
  );
}
