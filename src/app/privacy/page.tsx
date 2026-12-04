import LegalPage from "@/components/LegalPage";
import { loadLegalDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: "How MOGVISION handles your face data: scans, models and reports stay on your iPhone. No account, no upload, no analytics.",
});

export default async function Page() {
  return <LegalPage eyebrow="Legal" numbered document={await loadLegalDocument("privacy")} />;
}
