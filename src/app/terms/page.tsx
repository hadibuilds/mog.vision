import LegalPage from "@/components/LegalPage";
import { loadLegalDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Use",
  description: "The terms for using MOGVISION, including scan credits, Sculpt as a simulation, and acceptable use.",
});

export default async function Page() {
  return <LegalPage eyebrow="Legal" numbered document={await loadLegalDocument("terms")} />;
}
