import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Droplets, Factory, Fuel, Mail, MapPin, Phone, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { businesses, type Business } from "@/config/businesses";
import { company, site } from "@/config/site";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl, websiteLd } from "@/lib/seo";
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

const firstExisting = (paths?: string[]) => paths?.find((p) => publicFileExists(p));

const Eyebrow = ({ children }: { children: string }) => (
  <p className="flex items-center gap-3 text-sm font-medium tracking-wide uppercase">
    <span aria-hidden className="h-0.5 w-8 bg-signal" />
    {children}
  </p>
);

export default function HubPage() {
  // Cards stay uniform: photos are used only once every business has one, otherwise all use the designed panel.
  const allHavePhotos = businesses.every((b) => firstExisting(b.images));
  // Hero photography: a dedicated hub photo when supplied, otherwise a representative image already in the project.
  const heroSrc = firstExisting(["/media/hub/hero.jpg"]) ?? resolveMedia("app-haulage")?.src;
  const aboutSrc = firstExisting(["/media/hub/about.jpg"]) ?? resolveMedia("svc-storage")?.src;

  // Solutions are drawn from X-Tend's documented products and services.
  const [diesel, , oil] = products;
  const storage = services[0]!;
  const solutions: { icon: LucideIcon; name: string; text: string; href: string }[] = [
    { icon: Fuel, name: "Diesel & petrol treatment", text: diesel!.summary, href: "/x-tend/products" },
    { icon: Droplets, name: "Engine oil conditioning", text: oil!.summary, href: `/x-tend/products/${oil!.slug}` },
    { icon: ShieldCheck, name: "Fuel storage & monitoring", text: storage.summary, href: "/x-tend/services" },
  ];
  const sectors: { slug: string; icon: LucideIcon }[] = [
    { slug: "fleets", icon: Truck },
    { slug: "telecommunications-and-manufacturing", icon: Factory },
    { slug: "hospitals-health-care-facilities", icon: Building2 },
  ];

  return (
    <>
      <JsonLd data={websiteLd()} />
      {/* Hero */}
      <section className="on-dark relative isolate flex min-h-[82svh] items-center overflow-hidden bg-ink pt-[calc(var(--header-h)+2rem)] pb-24 text-bone">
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
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-sm font-medium tracking-wide text-bone/80 uppercase [animation:fade-up_.9s_var(--ease-out-expo)_both]">
              <span aria-hidden className="h-0.5 w-10 bg-signal" />
              Integrated energy solutions
            </p>
            <h1 className="display mt-7 text-display-xl">
              <span className="block [animation:rise_1s_var(--ease-out-expo)_.08s_both]">Engineered</span>
              <span className="block [animation:rise_1s_var(--ease-out-expo)_.16s_both]">
                for <span className="text-signal">progress.</span>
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
        </div>
      </section>

      {/* Our businesses */}
      <section id="businesses" className="py-20 md:py-28">
        <div className="container-x">
          <div className="grid-12 items-end gap-y-6" data-reveal>
            <div className="col-span-12 lg:col-span-6">
              <Eyebrow>Our businesses</Eyebrow>
              <h2 className="display mt-5 text-display-m">A focused portfolio for operational excellence.</h2>
            </div>
            <p className="col-span-12 text-ink/65 lg:col-span-5 lg:col-start-8 lg:border-l lg:border-ink/12 lg:pl-8">
              Sector-specific solutions that improve operational efficiency, reduce downtime and support a more sustainable future.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {businesses.map((b) => (
              <BusinessCard key={b.slug} business={b} usePhoto={allHavePhotos} />
            ))}
          </ul>
        </div>
      </section>

      {/* Our solutions */}
      <section aria-labelledby="solutions-t" className="bg-bone py-16 md:py-20">
        <div className="container-x grid-12 items-start gap-y-10">
          <div className="col-span-12 lg:col-span-4" data-reveal>
            <Eyebrow>Our solutions</Eyebrow>
            <h2 id="solutions-t" className="display mt-5 text-display-s">Solutions that keep your operations moving.</h2>
          </div>
          <ul className="col-span-12 grid gap-8 md:grid-cols-3 lg:col-span-8">
            {solutions.map(({ icon: Icon, name, text, href }, i) => (
              <li key={name} className={cn("md:pl-8", i > 0 && "md:border-l md:border-ink/12")} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <Link href={href} className="group block">
                  <Icon className="size-9 text-signal" strokeWidth={1.4} aria-hidden />
                  <h3 className="mt-4 text-xl font-semibold transition-colors group-hover:text-signal">{name}</h3>
                  <p className="mt-2 line-clamp-4 text-sm text-ink/65">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink/80 transition-[gap] duration-300 group-hover:gap-2.5 group-hover:text-signal">
                    Learn more <ArrowRight className="size-3.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-t" className="py-20 md:py-28">
        <div className="container-x">
          <div className="grid-12 items-end gap-y-6" data-reveal>
            <div className="col-span-12 lg:col-span-6">
              <Eyebrow>Industries we serve</Eyebrow>
              <h2 id="industries-t" className="display mt-5 text-display-m">Trusted by operations across key sectors.</h2>
            </div>
            <p className="col-span-12 text-ink/65 lg:col-span-5 lg:col-start-8 lg:border-l lg:border-ink/12 lg:pl-8">
              Built for businesses with high energy demands and critical equipment that cannot afford to fail.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {sectors.map(({ slug, icon: Icon }) => {
              const ind = industries.find((i) => i.slug === slug);
              if (!ind) return null;
              const photo = resolveMedia(ind.media);
              return (
                <li key={slug} data-reveal>
                  <Link href={`/x-tend/industries/${slug}`} className="on-dark group relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink-2 p-6 text-bone">
                    {photo ? (
                      <Image src={photo.src} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="grade object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105" />
                    ) : (
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-signal/25 via-ink-2 to-ink" />
                    )}
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
                    <div className="relative flex items-end gap-4">
                      <Icon className="size-9 shrink-0 text-bone/90" strokeWidth={1.3} aria-hidden />
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold">{ind.name}</h3>
                        <p className="mt-1 text-sm text-bone/70">{ind.summary}</p>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-signal text-white transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight className="size-4" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-6">
            <Link href="/x-tend/industries" className="link-underline inline-flex items-center gap-2 text-sm font-medium">All industries <ArrowUpRight className="size-4" aria-hidden /></Link>
          </p>
        </div>
      </section>

      {/* About + call to action */}
      <section id="about" aria-labelledby="about-t" className="grid overflow-hidden lg:grid-cols-[1.15fr_1fr]">
        <div className="relative isolate bg-paper">
          {aboutSrc && (
            <div aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)] lg:block">
              <Image src={aboutSrc} alt="" fill sizes="30vw" className="grade object-cover" />
              <div className="absolute inset-0 bg-signal/25 mix-blend-multiply" />
            </div>
          )}
          <div className="container-x py-20 md:py-28 lg:max-w-[48rem] lg:pr-[22%]">
            <Eyebrow>About Milemaster</Eyebrow>
            <h2 id="about-t" className="display mt-5 text-display-m">One company. Integrated solutions.</h2>
            <p className="mt-6 max-w-md text-ink/70">
              {company.name} operates several businesses from {company.address.city}, {company.address.country}. X-Tend is available now, with more on the way.
            </p>
            <p className="mt-6">
              <Link href="/x-tend/about" className="link-underline inline-flex items-center gap-2 font-medium text-signal">Learn more about X-Tend <ArrowRight className="size-4" aria-hidden /></Link>
            </p>
          </div>
        </div>
        <div className="on-dark relative isolate flex items-center overflow-hidden bg-gradient-to-br from-signal to-signal-deep text-white">
          <div aria-hidden className="absolute -top-1/3 -right-1/4 -z-10 size-[30rem] rounded-full bg-white/10 blur-3xl" />
          <div className="px-[var(--gutter)] py-20 md:py-28 lg:pl-20">
            <p className="flex items-center gap-3 text-sm font-medium tracking-wide uppercase"><span aria-hidden className="h-0.5 w-8 bg-white" />Let’s work together</p>
            <h2 className="display mt-5 text-display-m">Talk to our team.</h2>
            <p className="mt-5 max-w-sm text-white/85">Tell us about your operation and how we can help.</p>
            <ButtonLink href="/x-tend/request-a-quote" variant="inverse" size="lg" className="mt-8">Request a quote</ButtonLink>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 md:py-28">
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
        <Image src={src} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="grade object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105" />
      ) : (
        <div aria-hidden className={cn("absolute inset-0 bg-gradient-to-br via-ink-2 to-ink", b.accent.glow)}>
          <Icon className="absolute -right-6 -bottom-6 size-72 text-bone/[0.07]" strokeWidth={0.8} />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/30" />
      <div className="relative flex h-full min-h-[22rem] flex-col p-8">
        <span className={cn("grid size-14 place-items-center rounded-2xl shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]", b.accent.badge)}>
          <Icon className="size-7" strokeWidth={1.7} aria-hidden />
        </span>
        <div className="mt-auto">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="display text-4xl">{b.name}</h3>
            {!live && <span className="rounded-full bg-bone/12 px-3 py-1 text-sm text-bone/80">Coming soon</span>}
          </div>
          <p className="mt-1 font-medium text-bone/90">{b.tagline}</p>
          <p className="mt-3 max-w-sm text-sm text-bone/70">{b.description}</p>
          {live && (
            <p className="mt-6">
              <span className="inline-flex items-center gap-2 text-sm font-medium transition-[gap] duration-300 group-hover:gap-3">
                Learn more <ArrowRight className="size-4" aria-hidden />
              </span>
            </p>
          )}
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
