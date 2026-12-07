import { HubHeader } from "@/components/hub/HubHeader";
import { HubFooter } from "@/components/hub/HubFooter";

/** Milemaster group shell: the business hub and company-level pages. */
export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HubHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <HubFooter />
    </>
  );
}
