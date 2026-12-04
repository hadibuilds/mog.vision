import JsonLd from "@/components/JsonLd";
import { Closing, Features, Hero, HowItWorks, Pricing, Privacy, Questions } from "@/components/home/Sections";
import { faqJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={faqJsonLd} />
      <Hero />
      <HowItWorks />
      <Features />
      <Privacy />
      <Pricing />
      <Questions />
      <Closing />
    </main>
  );
}
