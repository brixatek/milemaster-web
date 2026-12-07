import Link from "next/link";
import { ArrowUpRight, Droplets, Flame, Gauge, ShieldCheck, Sparkles, Timer } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { ProofBand } from "@/components/sections/ProofBand";
import { ApplicationsShowcase } from "@/components/sections/ApplicationsShowcase";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { EmissionsCalculator } from "@/components/sections/EmissionsCalculator";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink } from "@/components/ui/Button";
import { applications } from "@/content/applications";
import { products, fuelLabels } from "@/content/products";
import { services } from "@/content/services";
import { resources } from "@/content/resources";
import { industries } from "@/content/industries";
import { featuredTestimonials, reviewSummary } from "@/content/evidence";
import { pageMetadata } from "@/lib/seo";
import type { ArtVariant } from "@/components/ui/ArtPanel";

export const metadata = pageMetadata({ path: "/x-tend" });

const appArt: Record<string, ArtVariant> = {
  "cars-buses-and-suvs": "flow",
  "boats-and-marine-vessels": "contour",
  "fleet-logistics": "signal",
  "haulage-and-heavy-duty-equipment": "spray",
  "agriculture-and-farming": "tank",
  generators: "lattice",
};

const benefits = [
  { icon: Gauge, title: "Restores power & performance", text: "Cleans injectors and combustion chambers so engines deliver their designed output." },
  { icon: Flame, title: "Increases fuel efficiency", text: "More complete combustion and lower friction mean fewer litres for the same work." },
  { icon: ShieldCheck, title: "Prevents ethanol damage", text: "Protects seals and fuel lines from alcohol-blended petrol." },
  { icon: Sparkles, title: "Cleans engine deposits", text: "Dissolves carbon, gums and varnish from the fuel system." },
  { icon: Droplets, title: "Controls moisture", text: "Disperses water to stop phase separation, corrosion and microbial growth." },
  { icon: Timer, title: "Promotes engine longevity", text: "Lubricity and TBN support extend component and oil life." },
];

const gaps = [
  { n: "01", title: "The fuel gap", text: "Imported fuel often arrives short of the detergents, cetane improvers and stabilisers modern engines need — so machines run below their designed efficiency." },
  { n: "02", title: "The lubricant gap", text: "Some locally blended oils lack the anti-wear and anti-friction packages that high-load engines depend on, wasting energy as friction." },
  { n: "03", title: "The storage gap", text: "Water, oxygen and microbes degrade diesel and ethanol-petrol in storage, turning paid-for fuel into sludge." },
];

export default function HomePage() {
  const [lead, ...rest] = products;
  return (
    <>
      <HomeHero />
      <ProofBand />

      {/* Company introduction */}
      <section className="py-24 md:py-36">
        <div className="container-x grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <SectionHeading eyebrow="About X-Tend" title={<>Three decades of engineering, <span className="text-ink/45">one obsession: efficiency.</span></>} size="l" />
          </div>
          <div className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:pt-24" data-reveal>
            <div className="card p-7">
              <p className="text-sm font-medium text-signal">Research &amp; field-testing</p>
              <p className="mt-3 text-ink/70">More than 30 years of specialised research and field-testing, dedicated to solving complex fuel problems with measurable value for customers.</p>
            </div>
            <div className="card p-7">
              <p className="text-sm font-medium text-signal">Formulated in the USA</p>
              <p className="mt-3 text-ink/70">Formulated for petrol, ethanol-blended and diesel engines, X-Tend optimises combustion and protects internal components.</p>
            </div>
            <div className="sm:col-span-2">
              <MediaFrame mediaKey="lab-experiments" fallback="lattice" label="Fuel chemistry" index="LAB" className="aspect-[16/9] rounded-[2rem]" />
            </div>
          </div>
        </div>
      </section>

      {/* The performance gap */}
      <section className="px-3 md:px-5">
        <div className="on-dark relative isolate overflow-hidden rounded-[2.5rem] bg-ink py-24 text-bone md:rounded-[3rem] md:py-36">
          <div aria-hidden className="absolute -top-1/4 left-1/2 -z-10 size-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.22),transparent)] blur-3xl" />
          <div className="container-x">
            <SectionHeading
              eyebrow="Why it matters"
              align="split"
              title="Your engine was designed for better fuel than it gets."
              intro="Manufacturers engineer engines around high-specification fuels and oils. Where supply falls short, efficiency leaks away silently. X-Tend restores what is missing."
            />
            <ol className="mt-16 grid gap-4 md:mt-24 md:grid-cols-3">
              {gaps.map((g, i) => (
                <li key={g.n} className="card-dark relative overflow-hidden p-8 md:p-10" data-reveal style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}>
                  <span aria-hidden className="display pointer-events-none absolute -top-4 -right-2 text-[9rem] leading-none text-bone/[0.05]">{g.n}</span>
                  <h3 className="relative text-3xl font-medium">{g.title}</h3>
                  <p className="relative mt-4 text-bone/65">{g.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 md:py-36" aria-labelledby="products-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading eyebrow="The range" title={<span id="products-title">Three conditioners. Every engine you run.</span>} />
            <ButtonLink href="/x-tend/products" variant="secondary">Compare all products</ButtonLink>
          </div>
          <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-12">
            <ProductFeature product={lead!} large />
            <div className="grid gap-4 lg:col-span-5">
              {rest.map((p) => (
                <ProductFeature key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="bg-bone py-24 md:py-36">
        <div className="container-x">
          <SectionHeading eyebrow="Applications" align="split" title="Engineered for the work your engines do." intro="Precision treatments for petrol, diesel and bio-fuel engines, from a single car to a 24/7 power plant." />
          <div className="mt-16 md:mt-24">
            <ApplicationsShowcase
              items={applications.map((a, i) => ({
                slug: a.slug,
                name: a.name,
                kicker: a.kicker,
                summary: a.summary,
                visual: <MediaFrame mediaKey={a.media} fallback={appArt[a.slug] ?? "flow"} index={String(i + 1).padStart(2, "0")} className="size-full rounded-none" sizes="40vw" />,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 md:py-36">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading eyebrow="Outcomes" title="What X-Tend does inside the engine." />
            <ButtonLink href="/x-tend/faq" variant="secondary">Read the technical FAQ</ButtonLink>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={"card group p-8 transition-transform duration-500 ease-(--ease-out-expo) hover:-translate-y-1"} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}>
                <span className="grid size-12 place-items-center rounded-2xl bg-signal/10 text-signal transition-colors duration-300 group-hover:bg-signal group-hover:text-white">
                  <Icon className="size-6" strokeWidth={1.6} aria-hidden />
                </span>
                <h3 className="mt-8 text-2xl font-medium">{title}</h3>
                <p className="mt-3 max-w-md text-ink/65">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services split */}
      <section aria-labelledby="services-title" className="on-dark px-3 text-bone md:px-5">
        <h2 id="services-title" className="sr-only">Services</h2>
        <div className="grid gap-3 md:gap-5 lg:grid-cols-2">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/x-tend/services/${s.slug}`} className="group relative flex min-h-[32rem] flex-col justify-end overflow-hidden rounded-[2.5rem] bg-ink p-8 md:p-12 lg:min-h-[42rem]">
              <MediaFrame mediaKey={s.media} fallback={i === 0 ? "tank" : "signal"} className="absolute inset-0 rounded-none transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.04]" sizes="50vw" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/0" />
              <div className="relative max-w-lg">
                <p className="inline-flex rounded-full bg-bone/10 px-3 py-1 text-sm text-bone/85 backdrop-blur">{s.short}</p>
                <h3 className="display mt-5 text-display-s">{s.name}</h3>
                <p className="mt-4 text-bone/70">{s.summary}</p>
                <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink transition-colors group-hover:bg-signal group-hover:text-white">
                  Explore the service <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32">
        <div className="on-dark container-x">
          <div className="rounded-[2.5rem] bg-ink p-6 text-bone md:rounded-[3rem] md:p-10">
            <TestimonialSlider items={featuredTestimonials} rating={reviewSummary.rating} count={reviewSummary.count} />
            <div className="mt-8 flex justify-end">
              <ButtonLink href="/x-tend/tests-and-testimonials" variant="secondary">All tests &amp; testimonials</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="pb-24 md:pb-36">
        <div className="container-x">
          <div className="on-dark relative isolate overflow-hidden rounded-[2.5rem] bg-ink-3 p-8 text-bone md:rounded-[3rem] md:p-16">
            <div aria-hidden className="absolute -right-1/4 -bottom-1/2 -z-10 size-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(47_125_79/0.35),transparent)] blur-3xl" />
            <div className="grid-12 items-center gap-y-12">
              <div className="col-span-12 lg:col-span-6 lg:pr-12">
                <SectionHeading eyebrow="Emissions" title="Every litre you don’t burn is 2.6 kg of CO₂ that never exists." intro="Efficiency is the most direct emissions strategy available to a diesel-dependent business. Model it with your own numbers." />
                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink href="/x-tend/resources/carbon-emission-reduction" variant="inverse">How the maths works</ButtonLink>
                  <ButtonLink href="/x-tend/resources/lower-energy-tariffs" variant="secondary">Blended cost of energy</ButtonLink>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-6" data-reveal>
                <EmissionsCalculator />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries + resources */}
      <section className="pb-24 md:pb-36">
        <div className="container-x grid-12 gap-y-20">
          <div className="col-span-12 lg:col-span-5">
            <SectionHeading eyebrow="Industries" title="Built for operations where downtime is not an option." size="s" />
            <ul className="mt-10 flex flex-wrap gap-2.5">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/x-tend/industries/${ind.slug}`} className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-lg font-medium shadow-[0_0_0_1px_rgb(12_14_17/0.08)] transition-all duration-300 hover:bg-ink hover:text-bone hover:shadow-[0_12px_24px_-12px_rgb(12_14_17/0.5)]">
                    {ind.name}
                    <ArrowUpRight className="size-4 text-ink/40 transition-colors group-hover:text-signal-bright" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <SectionHeading eyebrow="Resources" title="Know your fuel." size="s" />
            <ul className="mt-10 grid gap-3">
              {resources.slice(0, 4).map((r) => (
                <li key={r.slug}>
                  <Link href={`/x-tend/resources/${r.slug}`} className="card group block p-6 transition-transform duration-500 ease-(--ease-out-expo) hover:-translate-y-0.5">
                    <p className="text-sm text-ink/55">{r.category} · {r.readingMinutes} min read</p>
                    <p className="mt-2 font-display text-2xl font-medium tracking-tight transition-colors group-hover:text-signal">{r.title}</p>
                    <p className="mt-2 text-ink/65">{r.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/x-tend/resources" variant="ghost" className="mt-6">All resources</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function ProductFeature({ product: p, large }: { product: (typeof products)[number]; large?: boolean }) {
  const figure = p.keyFigures[0]!;
  const fallback = p.fuel === "diesel" ? "spray" : p.fuel === "petrol" ? "flow" : "lattice";
  if (large) {
    return (
      <Link href={`/x-tend/products/${p.slug}`} className="on-dark group relative isolate grid overflow-hidden rounded-[2.5rem] bg-ink text-bone lg:col-span-7 lg:min-h-[36rem]">
        <div aria-hidden className="absolute -right-10 -bottom-10 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.4),transparent)] blur-2xl" />
        <div className="relative z-10 flex max-w-md flex-col justify-between p-8 md:p-12">
          <div>
            <p className="inline-flex rounded-full bg-bone/10 px-3 py-1 text-sm text-bone/85">{fuelLabels[p.fuel]}</p>
            <h3 className="display mt-6 text-display-s">{p.name}</h3>
            <p className="mt-4 text-bone/70">{p.summary}</p>
          </div>
          <div className="mt-10 flex items-end gap-6">
            <p>
              <span className="display block text-6xl">{figure.value}</span>
              <span className="mt-1 block text-sm text-bone/60">{figure.label}</span>
            </p>
            <span className="mb-1 grid size-12 place-items-center rounded-full bg-bone text-ink transition-colors duration-300 group-hover:bg-signal group-hover:text-white">
              <ArrowUpRight className="size-5" aria-hidden />
            </span>
          </div>
        </div>
        <MediaFrame mediaKey={p.media} fallback={fallback} fit="contain" className="absolute inset-y-0 right-0 w-1/2 rounded-none !bg-transparent transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-105 max-lg:hidden" sizes="30vw" />
      </Link>
    );
  }
  return (
    <Link href={`/x-tend/products/${p.slug}`} className="card group relative grid min-h-[17rem] overflow-hidden transition-transform duration-500 ease-(--ease-out-expo) hover:-translate-y-1 sm:grid-cols-[1fr_11rem]">
      <div className="flex flex-col justify-between p-8">
        <div>
          <p className="inline-flex rounded-full bg-signal/10 px-3 py-1 text-sm font-medium text-signal">{fuelLabels[p.fuel]}</p>
          <h3 className="mt-4 text-3xl font-medium">{p.name}</h3>
          <p className="mt-3 text-ink/65">{p.summary}</p>
        </div>
        <div className="mt-8 flex items-end justify-between gap-6">
          <p>
            <span className="display block text-5xl">{figure.value}</span>
            <span className="mt-1 block text-sm text-ink/55">{figure.label}</span>
          </p>
          <span className="grid size-10 place-items-center rounded-full bg-ink/5 text-ink/50 transition-colors duration-300 group-hover:bg-signal group-hover:text-white">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </div>
      </div>
      <MediaFrame mediaKey={p.media} fallback={fallback} fit="contain" pad="p-1 scale-125" className="m-3 hidden rounded-[1.5rem] sm:block" sizes="11rem" />
    </Link>
  );
}
