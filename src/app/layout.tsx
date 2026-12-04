import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { rootJsonLd } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import "./globals.css";

const title = `${site.name}, your face measured in 3D`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.company, url: site.companyUrl }],
  publisher: site.legalName,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    url: absoluteUrl("/"),
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  ...(site.appStoreId ? { itunes: { appId: site.appStoreId } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ece8e0" },
    { media: "(prefers-color-scheme: dark)", color: "#10172b" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <JsonLd data={rootJsonLd} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
