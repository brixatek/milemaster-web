import Link from "next/link";
import { MilemasterLogo } from "@/components/ui/Logo";
import { businesses } from "@/config/businesses";
import { company } from "@/config/site";

export function HubFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark rounded-t-[2.5rem] bg-ink text-bone md:rounded-t-[3.5rem]">
      <div className="container-x grid-12 gap-y-10 py-16">
        <div className="col-span-12 lg:col-span-4">
          <MilemasterLogo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/60">{company.name}. One company, several businesses.</p>
        </div>
        <nav aria-label="Quick links" className="col-span-6 lg:col-span-2">
          <p className="mb-4 text-sm text-bone/60">Quick links</p>
          <ul className="space-y-2.5 text-sm">
            {[["Home", "/"], ["Businesses", "/#businesses"], ["About", "/#about"], ["Contact", "/#contact"]].map(([label, href]) => (
              <li key={href}><Link href={href!} className="link-underline text-bone/80 hover:text-bone">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Businesses" className="col-span-6 lg:col-span-2">
          <p className="mb-4 text-sm text-bone/60">Businesses</p>
          <ul className="space-y-2.5 text-sm">
            {businesses.map((b) => (
              <li key={b.slug}>
                {b.status === "live" ? (
                  <Link href={b.href} className="link-underline text-bone/80 hover:text-bone">{b.name}</Link>
                ) : (
                  <span className="text-bone/45">{b.name} · soon</span>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <address className="col-span-6 space-y-2 text-sm not-italic text-bone/75 lg:col-span-4 lg:col-start-9">
          <p className="mb-4 text-bone/60">Head office</p>
          <p>{company.address.street}, {company.address.area}, {company.address.city}, {company.address.country}</p>
          <p><a href={company.phones[0].href} className="link-underline tabular hover:text-bone">{company.phones[0].display}</a></p>
          <p><a href={`mailto:${company.email}`} className="link-underline break-all hover:text-bone">{company.email}</a></p>
        </address>
      </div>
      <div className="container-x flex flex-col gap-4 border-t border-bone/10 pt-8 pb-28 text-xs text-bone/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {company.legalName ?? company.name}. All rights reserved.</p>
        <ul className="flex gap-6">
          <li><Link href="/privacy" className="hover:text-bone">Privacy policy</Link></li>
          <li><Link href="/terms" className="hover:text-bone">Terms of use</Link></li>
        </ul>
      </div>
    </footer>
  );
}
