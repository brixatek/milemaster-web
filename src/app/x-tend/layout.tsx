import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";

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
