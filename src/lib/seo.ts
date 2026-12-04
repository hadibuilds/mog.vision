import type { Metadata } from "next";
import { faqs } from "./faqs";
import { absoluteUrl, site } from "./site";

/** Per-page metadata with a canonical URL and matching Open Graph tags. The social image comes from the root layout. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${site.name}`, description, url },
    twitter: { title: `${title} | ${site.name}`, description },
  };
}

const organization = {
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.company,
  legalName: site.legalName,
  url: site.companyUrl,
  email: site.supportEmail,
  contactPoint: { "@type": "ContactPoint", email: site.supportEmail, contactType: "customer support" },
};

const app = {
  "@type": ["SoftwareApplication", "MobileApplication"],
  "@id": `${site.url}/#app`,
  name: site.name,
  url: absoluteUrl("/"),
  description: site.description,
  applicationCategory: "PhotographyApplication",
  operatingSystem: "iOS 17 or later",
  ...(site.appStoreUrl ? { installUrl: site.appStoreUrl, downloadUrl: site.appStoreUrl } : {}),
  offers: site.creditPacks.map((pack) => ({
    "@type": "Offer",
    name: pack.credits === 1 ? "1 scan credit" : `${pack.credits} scan credits`,
    price: pack.price.toFixed(2),
    priceCurrency: "USD",
  })),
  publisher: { "@id": `${site.url}/#organization` },
};

const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: absoluteUrl("/"),
  name: site.name,
  inLanguage: "en-US",
  publisher: { "@id": `${site.url}/#organization` },
};

export const rootJsonLd = { "@context": "https://schema.org", "@graph": [organization, app, website] };

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
