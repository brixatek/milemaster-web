import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { BackToTop } from "@/components/layout/BackToTop";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { JsonLd } from "@/components/ui/JsonLd";
import { brand, site } from "@/config/site";
import { organizationLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.defaultTitle, template: site.titleTemplate },
  description: site.defaultDescription,
  applicationName: `${brand.name} by Milemaster`,
  formatDetection: { telephone: false },
  openGraph: { siteName: `${brand.name} · Milemaster Integrated Services`, locale: site.locale, type: "website" },
};

export const viewport: Viewport = {
  themeColor: brand.colors.ink,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        {children}
        <BackToTop />
        <RevealObserver />
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
