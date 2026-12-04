import LegalPage from "@/components/LegalPage";
import { loadLegalDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/support",
  title: "Support",
  description: "Help with MOGVISION: iPhone requirements, getting a good scan, scan credits and iCloud, and deleting your data.",
});

export default async function Page() {
  return <LegalPage eyebrow="Help" document={await loadLegalDocument("support")} />;
}
