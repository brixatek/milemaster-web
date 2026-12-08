import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Blocks } from "@/components/ui/Blocks";
import { JsonLd } from "@/components/ui/JsonLd";
import { allTestimonials, reviewSummary } from "@/content/evidence";
import { faqs } from "@/content/faq";
import { products } from "@/content/products";
import { blocksToText } from "@/lib/search";
import { faqLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Reduce Fuel Consumption & Cut Fuel Costs in Nigeria",
  description:
    "Improve fuel efficiency and reduce fuel expenditure for cars, generators, fleets and heavy equipment. X-Tend fuel and oil conditioners restore lost engine efficiency. See how, and what customers report.",
  path: "/x-tend/reduce-fuel-consumption",
});

const topics = ["oil-additive-fuel", "savings-possible"];

export default function ReduceFuelConsumptionPage() {
  const answers = faqs.filter((f) => topics.includes(f.id));
  const reports = allTestimonials.filter((t) => /consumption|saved|mileage|fuel/i.test(t.quote)).slice(0, 4);

  return (
    <>
      <JsonLd data={faqLd(answers.map((f) => ({ question: f.question, answer: blocksToText(f.answer) })))} />
      <PageHero
        crumbs={[{ name: "Reduce fuel consumption", href: "/x-tend/reduce-fuel-consumption" }]}
        eyebrow="Fuel efficiency"
        title="Reduce fuel consumption. Cut what you spend on fuel."
        intro="Poor fuel quality, deposits and engine friction quietly waste fuel in every vehicle, generator and machine. X-Tend conditions both the fuel and the engine so you get more work from every litre."
      />

      <section className="container-x grid-12 gap-y-10 py-16 md:py-24">
        <div className="col-span-12 lg:col-span-4">
          <h2 className="display text-display-s">Where your fuel goes to waste</h2>
        </div>
        <ul className="col-span-12 grid gap-4 md:grid-cols-3 lg:col-span-8">
          {[
            ["Poor fuel quality", "Where fuel quality is inconsistent, an engine can lose 15–30% of its designed efficiency through poor atomisation, moisture and friction."],
            ["Engine friction", "Parasitic friction can take up to 10% of an engine’s potential output before it reaches the wheels or the alternator."],
            ["Unmeasured consumption", "Savings often go unnoticed because baseline consumption is rarely measured. Measure before and after to see the difference."],
          ].map(([t, d]) => (
            <li key={t} className="card p-6">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-ink/70">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-bone py-16 md:py-24">
        <div className="container-x">
          <h2 className="display text-display-s max-w-2xl">Three conditioners, one goal: more from every litre</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {products.map((p) => (
              <li key={p.slug} className="card p-6">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-ink/70">{p.summary}</p>
                <Link href={`/x-tend/products/${p.slug}`} className="link-underline mt-4 inline-flex items-center gap-2 text-sm font-medium text-signal">
                  View product <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x grid-12 gap-y-10 py-16 md:py-24">
        <div className="col-span-12 lg:col-span-4">
          <h2 className="display text-display-s">How it improves efficiency</h2>
        </div>
        <div className="col-span-12 space-y-10 lg:col-span-8">
          {answers.map((f) => (
            <div key={f.id}>
              <h3 className="text-xl font-semibold">{f.question}</h3>
              <div className="mt-3"><Blocks blocks={f.answer} /></div>
            </div>
          ))}
        </div>
      </section>

      {reports.length > 0 && (
        <section className="bg-bone py-16 md:py-24">
          <div className="container-x">
            <h2 className="display text-display-s">What customers report</h2>
            <p className="mt-3 text-ink/70">Rated {reviewSummary.rating}/5 from {reviewSummary.count} reviews. Individual results vary with equipment, fuel and operating conditions.</p>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {reports.map((t) => (
                <li key={t.name} className="card p-6">
                  <blockquote className="text-ink/80">“{t.quote}”</blockquote>
                  <p className="mt-4 text-sm font-medium">{t.name} <span className="font-normal text-ink/65">· {t.product}</span></p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Start measuring your savings" body="Tell us about your vehicles, generators or fleet and we will help you set up a before-and-after trial." quoteLabel="Request a quote" />
    </>
  );
}
