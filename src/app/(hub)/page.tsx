import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, FlaskConical, Layers, Leaf, Mail, MapPin, Phone, Settings, ShieldCheck, Store } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { businesses, type Business } from "@/config/businesses";
import { company, site } from "@/config/site";
import { proofPoints } from "@/content/evidence";
import { absoluteUrl } from "@/lib/seo";
import { publicFileExists, resolveMedia } from "@/lib/media";
import { cn } from "@/lib/cn";

const title = "Milemaster Integrated Services";
const description = "Industrial solutions in fuel, lubrication and renewable energy. Explore the Milemaster businesses.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: { type: "website", url: absoluteUrl("/"), title, description, siteName: title, locale: site.locale },
};

const values = [
  { icon: Settings, title: "Operational efficiency", text: "Keep your assets running at peak performance." },
  { icon: Leaf, title: "Sustainability", text: "Cleaner, smarter energy for a lower-carbon future." },
  { icon: ShieldCheck, title: "Reliability", text: "Proven solutions you can count on." },
  { icon: BarChart3, title: "Business growth", text: "Enable long-term, cost-effective operations." },
];

const firstExisting = (paths?: string[]) => paths?.find((p) => publicFileExists(p));

export default function HubPage() {
  // Cards stay uniform: photos are used only once every business has one, otherwise all use the designed panel.
  const allHavePhotos = businesses.every((b) => firstExisting(b.images));
  const liveCount = businesses.filter((b) => b.status === "live").length;
  // Hero photography: a dedicated hub photo when supplied, otherwise a representative image already in the project.
  const heroSrc = firstExisting(["/media/hub/hero.jpg"]) ?? resolveMedia("app-haulage")?.src;
  const stats = [
    { icon: Layers, value: String(businesses.length), label: "Businesses" },
    { icon: MapPin, value: "1", label: `Head office (${company.address.city})` },
    { icon: FlaskConical, value: `${proofPoints[0].value}${proofPoints[0].suffix}`, label: "Years of X-Tend research" },
    { icon: Store, value: String(proofPoints[3].value), label: "X-Tend stockists across Nigeria" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="on-dark relative isolate overflow-hidden bg-ink pt-[calc(var(--header-h)+3rem)] text-bone">
        <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[68%]">
          {heroSrc ? (
            <Image src={heroSrc} alt="" fill priority sizes="70vw" className="grade object-cover object-[60%_40%]" />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_60%_40%,rgb(229_55_45/0.45),transparent)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10 max-lg:from-ink/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        </div>
        <div aria-hidden className="absolute -top-1/3 -left-1/4 -z-10 size-[60vw] rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.28),transparent)] blur-3xl" />

        <div className="container-x">
          <div className="max-w-4xl pt-8 pb-16 md:pt-16 md:pb-24">
            <p className="flex items-center gap-3 text-sm font-medium tracking-wide text-bone/80 uppercase [animation:fade-up_.9s_var(--ease-out-expo)_both]">
              <span aria-hidden className="h-0.5 w-10 bg-signal" />
              Integrated industrial solutions
            </p>
            <h1 className="display mt-7 text-[clamp(2.25rem,1rem+4.6vw,5rem)]">
              <span className="block [animation:rise_1s_var(--ease-out-expo)_.08s_both]">Fueling operations.</span>
              <span className="block [animation:rise_1s_var(--ease-out-expo)_.16s_both]">
                Powering <span className="text-signal">progress.</span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lead leading-relaxed text-bone/80 [animation:fade-up_1s_var(--ease-out-expo)_.32s_both]">
              Industrial solutions in fuel, lubrication and renewable energy that keep businesses and communities across Nigeria moving.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 [animation:fade-up_1s_var(--ease-out-expo)_.42s_both]">
              <ButtonLink href="#businesses" size="lg" arrow={false}>
                <span className="inline-flex items-center gap-2.5">Explore our businesses <ArrowRight className="size-4" aria-hidden /></span>
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" size="lg" arrow={false}>Get in touch</ButtonLink>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-y-8 border-t border-bone/10 py-8 lg:grid-cols-4 lg:py-10">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <div key={label} className={cn("flex items-center gap-4 pr-4", i > 0 && "lg:border-l lg:border-bone/10 lg:pl-8")}>
                <Icon className="size-8 shrink-0 text-signal" strokeWidth={1.4} aria-hidden />
                <div>
                  <dd className="display text-3xl">{value}</dd>
                  <dt className="mt-0.5 text-sm text-bone/65">{label}</dt>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Businesses */}
      <section id="businesses" className="py-20 md:py-28">
        <div className="container-x grid-12 items-center gap-y-12">
          <div className="col-span-12 lg:col-span-3" data-reveal>
            <p className="flex items-center gap-3 text-sm font-medium tracking-wide uppercase"><span aria-hidden className="h-0.5 w-8 bg-signal" />Our businesses</p>
            <h2 className="display mt-5 text-display-s">
              {liveCount === 1 ? "One business live." : `${liveCount} businesses live.`} More to come.
            </h2>
            <p className="mt-5 text-ink/65">Sector-specific solutions that improve operational efficiency, reduce downtime and support a more sustainable future.</p>
          </div>
          <ul className="col-span-12 grid gap-4 md:grid-cols-2 lg:col-span-9 lg:pl-6">
            {businesses.map((b) => (
              <BusinessCard key={b.slug} business={b} usePhoto={allHavePhotos} />
            ))}
          </ul>
        </div>
      </section>

      {/* Values strip */}
      <section aria-label="What we stand for" className="px-3 md:px-5">
        <ul className="on-dark mx-auto grid max-w-[1400px] gap-px overflow-hidden rounded-[2.5rem] bg-bone/10 text-bone sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4 bg-ink p-8">
              <Icon className="size-8 shrink-0 text-signal" strokeWidth={1.4} aria-hidden />
              <div>
                <h3 className="text-lg font-medium">{title}</h3>
                <p className="mt-1 text-sm text-bone/60">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="py-24 md:py-32">
        <div className="container-x grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <p className="flex items-center gap-3 text-sm font-medium tracking-wide uppercase"><span aria-hidden className="h-0.5 w-8 bg-signal" />About us</p>
            <h2 className="display mt-6 text-display-m">One company, several businesses.</h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="text-lead text-ink/70">{company.name} operates several businesses from {company.address.city}, {company.address.country}. X-Tend is available now, with more on the way.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="pb-24 md:pb-32">
        <div className="container-x">
          <div className="card grid gap-8 p-8 md:grid-cols-3 md:p-12">
            <div>
              <MapPin className="size-6 text-signal" aria-hidden />
              <p className="mt-4 font-medium">Head office</p>
              <p className="mt-1 text-ink/65">{company.address.street}, {company.address.area}, {company.address.city}, {company.address.country}</p>
            </div>
            <div>
              <Phone className="size-6 text-signal" aria-hidden />
              <p className="mt-4 font-medium">Call us</p>
              <ul className="mt-1 text-ink/65">
                {company.phones.map((p) => (
                  <li key={p.href}><a href={p.href} className="link-underline tabular hover:text-ink">{p.display}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <Mail className="size-6 text-signal" aria-hidden />
              <p className="mt-4 font-medium">Email</p>
              <p className="mt-1 break-all text-ink/65"><a href={`mailto:${company.email}`} className="link-underline hover:text-ink">{company.email}</a></p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function BusinessCard({ business: b, usePhoto }: { business: Business; usePhoto: boolean }) {
  const live = b.status === "live";
  const src = usePhoto ? firstExisting(b.images) : undefined;
  const Icon = b.icon;
  const body = (
    <>
      {src ? (
        <Image src={src} alt="" fill sizes="(min-width:1024px) 38vw, 100vw" className="grade object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105" />
      ) : (
        <div aria-hidden className={cn("absolute inset-0 bg-gradient-to-br via-ink-2 to-ink", b.accent.glow)}>
          <Icon className="absolute -right-6 -bottom-6 size-64 text-bone/[0.07]" strokeWidth={0.8} />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/30" />
      <div className="relative flex h-full min-h-[21rem] flex-col p-7">
        <span className={cn("grid size-12 place-items-center rounded-xl shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]", b.accent.badge)}>
          <Icon className="size-6" strokeWidth={1.7} aria-hidden />
        </span>
        <div className="mt-auto">
          <h3 className="display text-3xl">{b.name}</h3>
          <p className="mt-1 font-medium text-bone/90">{b.tagline}</p>
          <p className="mt-3 max-w-sm text-sm text-bone/70">{b.description}</p>
          <p className="mt-5">
            {live ? (
              <span className="inline-flex items-center gap-2 text-sm font-medium transition-[gap] duration-300 group-hover:gap-3">
                Learn more <ArrowRight className="size-4" aria-hidden />
              </span>
            ) : (
              <span className="inline-flex rounded-full bg-bone/12 px-3 py-1 text-sm text-bone/80">Coming soon</span>
            )}
          </p>
        </div>
      </div>
    </>
  );
  const cls = "on-dark group relative isolate block h-full overflow-hidden rounded-[1.75rem] bg-ink text-bone shadow-[0_24px_48px_-28px_rgb(11_26_46/0.5)]";
  return (
    <li data-reveal>
      {live ? (
        <Link href={b.href} className={cn(cls, "transition-transform duration-500 ease-(--ease-out-expo) hover:-translate-y-1.5")}>{body}</Link>
      ) : (
        <div className={cls} aria-disabled="true">{body}</div>
      )}
    </li>
  );
}
