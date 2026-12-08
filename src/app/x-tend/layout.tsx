import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";

import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { default: site.defaultTitle, template: site.titleTemplate },
  description: site.defaultDescription,
  openGraph: { siteName: "X-Tend · Milemaster Integrated Services" },
};

/** X-Tend business shell: its own navigation and footer. */
export default function XTendLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppLink />
    </>
  );
}
