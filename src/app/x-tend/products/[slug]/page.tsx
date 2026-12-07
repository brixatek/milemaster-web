import { notFound } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";
import { AlertCircle, ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/sections/CtaBand";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { SpecTable } from "@/components/products/SpecTable";
import { ProductTabs } from "@/components/products/ProductTabs";
import { DosageCalculator } from "@/components/products/DosageCalculator";
import { products, getProduct, fuelLabels } from "@/content/products";
import { applications } from "@/content/applications";
import { pageMetadata, productLd } from "@/lib/seo";
import { resolveMedia } from "@/lib/media";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params) {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.name} — ${p.subtitle}`, description: p.summary, path: `/x-tend/products/${p.slug}` });
}

/** Two-column editorial block: sticky title on the left, content on the right. */
function Block({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={`${id}`} aria-labelledby={`${id}-t`} className="grid gap-8 border-t border-ink/10 py-16 first:border-t-0 md:py-24 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-40">
          <p className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-ink/[0.04] py-1.5 pr-4 pl-3 text-[0.8125rem]">
            <span aria-hidden className="size-1.5 rounded-full bg-signal" />
            {eyebrow}
          </p>
          <h2 id={`${id}-t`} className="display mt-5 text-display-s">{title}</h2>
        </div>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

export default async function ProductPage({ params }: Params) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = products.filter((x) => x.slug !== p.slug);
  const apps = applications.filter((a) => p.appliesTo.includes(a.slug));
  const image = resolveMedia(p.media);
  const fallback = p.fuel === "diesel" ? "spray" : p.fuel === "petrol" ? "flow" : "lattice";
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "benefits", label: "Benefits" },
    ...(p.dosage ? [{ id: "dosage", label: "Dosage" }] : []),
    ...(p.properties ? [{ id: "properties", label: "Technical data" }] : []),
    { id: "applications", label: "Applications" },
  ];
  const quoteHref = `/x-tend/request-a-quote?product=${p.slug}`;
  const presets = p.dosage?.rows.map(([v]) => Number((v.match(/[\d,]+/)?.[0] ?? "").replace(/,/g, ""))).filter((n) => n > 0) ?? [];

  return (
    <>
      <JsonLd data={productLd({ name: p.name, description: p.description, slug: p.slug, image: image?.src })} />

      {/* Hero */}
      <section className="on-dark relative isolate overflow-hidden rounded-b-[2.5rem] bg-ink pb-24 text-bone md:rounded-b-[3.5rem] md:pb-32">
        <div aria-hidden className="absolute -top-1/3 left-1/2 -z-10 size-[70vw] max-w-[1000px] rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.38),transparent)] blur-3xl" />
        <div aria-hidden className="blueprint absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        <div className="container-x pt-[calc(var(--header-h)+2rem)] md:pt-[calc(var(--header-h)+3rem)]">
          <Breadcrumbs items={[{ name: "Products", href: "/x-tend/products" }, { name: p.name, href: `/x-tend/products/${p.slug}` }]} />
          <div className="grid items-center gap-12 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
            <div>
              <ul className="flex flex-wrap gap-2 [animation:fade-up_.8s_var(--ease-out-expo)_both]">
                <li className="rounded-full bg-signal px-3.5 py-1 text-sm font-medium text-white">{fuelLabels[p.fuel]}</li>
                <li className="rounded-full bg-bone/10 px-3.5 py-1 text-sm text-bone/85 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]">{p.subtitle}</li>
              </ul>
              <h1 className="display mt-6 text-display-l [animation:rise_1s_var(--ease-out-expo)_.1s_both]">{p.name}</h1>
              <p className="mt-6 max-w-xl text-lead leading-relaxed text-bone/75 [animation:fade-up_1s_var(--ease-out-expo)_.25s_both]">{p.summary}</p>
              <div className="mt-9 flex flex-wrap gap-3 [animation:fade-up_1s_var(--ease-out-expo)_.35s_both]">
                <ButtonLink href={quoteHref} size="lg">Request a quote</ButtonLink>
                <ButtonLink href="/x-tend/where-to-buy" variant="secondary" size="lg">Where to buy</ButtonLink>
              </div>
            </div>
            <div className="relative [animation:fade-up_1.1s_var(--ease-out-expo)_.2s_both]">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-signal/25 blur-3xl" />
              <div className="glass rounded-[2.5rem] p-3">
                <MediaFrame mediaKey={p.media} fit="contain" pad="p-6" fallback={fallback} label={p.shortName} className="aspect-[5/4] rounded-[2rem] !bg-[radial-gradient(100%_80%_at_50%_0%,rgb(255_255_255/0.12),rgb(255_255_255/0.02))]" priority sizes="(min-width:1024px) 40vw, 100vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key figures overlap the hero */}
      <section aria-label="Key figures" className="relative z-10 -mt-14 md:-mt-16">
        <div className="container-x">
          <dl className="card grid overflow-hidden sm:grid-cols-3">
            {p.keyFigures.map((f) => (
              <div key={f.label} className="flex flex-col border-ink/8 p-7 max-sm:border-b sm:border-r sm:p-9 sm:last:border-r-0 max-sm:last:border-b-0" data-reveal>
                <dd className="display order-1 text-[clamp(2.5rem,2rem+2vw,4rem)]">{f.value}</dd>
                <dt className="order-2 mt-2 text-ink/60">{f.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-4 px-2 text-xs text-ink/55">Figures are as stated on the manufacturer’s data sheet. Results vary with equipment, fuel quality and operating conditions.</p>
        </div>
      </section>

      <ProductTabs items={tabs} ctaHref={quoteHref} />

      <div className="container-x">
        <Block id="overview" eyebrow="Overview" title={p.subtitle}>
          <p className="text-lead text-ink/80">{p.description}</p>
          <ul className="mt-8 grid gap-3">
            {p.overview.map((o) => (
              <li key={o} className="card flex gap-4 p-5 text-ink/75">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
                {o}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="benefits" eyebrow="Benefits" title="What it does">
          <ul className="grid gap-3 sm:grid-cols-2">
            {p.benefits.map((b) => (
              <li key={b} className="card flex items-start gap-4 p-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-signal/10 text-signal"><Check className="size-4" strokeWidth={2.5} aria-hidden /></span>
                <span className="pt-0.5">{b}</span>
              </li>
            ))}
          </ul>
          {(p.recommendedFor || p.suitableFor) && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.recommendedFor && (
                <div className="rounded-[1.75rem] bg-bone p-7">
                  <h3 className="text-xl font-medium">Recommended for</h3>
                  <ul className="mt-4 space-y-2 text-ink/75">{p.recommendedFor.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-signal" />{x}</li>)}</ul>
                </div>
              )}
              {p.suitableFor && (
                <div className="rounded-[1.75rem] bg-bone p-7">
                  <h3 className="text-xl font-medium">Also suitable for</h3>
                  <ul className="mt-4 space-y-2 text-ink/75">{p.suitableFor.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-signal" />{x}</li>)}</ul>
                </div>
              )}
            </div>
          )}
          {p.cautions && (
            <div className="mt-6 flex gap-4 rounded-[1.75rem] bg-amber/15 p-6 shadow-[inset_0_0_0_1px_rgb(233_162_59/0.35)]">
              <AlertCircle className="size-5 shrink-0 text-[#9a6200]" aria-hidden />
              <ul className="space-y-1">{p.cautions.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          )}
        </Block>

        {p.dosage && (
          <Block id="dosage" eyebrow="Dosage" title={p.dosage.caption}>
            {p.calculator && presets.length > 0 && (
              <div className="mb-6">
                <DosageCalculator productName={p.shortName} fluidLabel={p.calculator.fluidLabel} mlPerLitre={p.calculator.mlPerLitre} presets={presets} />
              </div>
            )}
            <SpecTable caption={p.dosage.caption} head={p.dosage.head} rows={p.dosage.rows} />
            {p.dosage.steps && (
              <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                {p.dosage.steps.map((s, i) => (
                  <li key={s.title} className="card p-6">
                    <span className="grid size-9 place-items-center rounded-full bg-ink text-sm font-semibold text-bone">{i + 1}</span>
                    <h3 className="mt-4 text-lg font-medium">{s.title}</h3>
                    <p className="mt-2 text-sm text-ink/70">{s.text}</p>
                  </li>
                ))}
              </ol>
            )}
          </Block>
        )}

        {p.properties && (
          <Block id="properties" eyebrow="Technical data" title={p.properties.caption}>
            <SpecTable caption={p.properties.caption} head={p.properties.head} rows={p.properties.rows} />
          </Block>
        )}

        <Block id="applications" eyebrow="Applications" title="Where it’s used">
          <p className="text-lead text-ink/75">{p.applications}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {apps.map((a) => (
              <li key={a.slug}>
                <Link href={`/x-tend/applications/${a.slug}`} className="card group flex items-center justify-between gap-4 p-5 transition-transform duration-500 ease-(--ease-out-expo) hover:-translate-y-0.5">
                  <span className="font-medium">{a.name}</span>
                  <span className="grid size-9 place-items-center rounded-full bg-ink/5 text-ink/40 transition-colors group-hover:bg-signal group-hover:text-white"><ArrowUpRight className="size-4" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Block>
      </div>

      <section className="bg-bone py-20 md:py-28" aria-labelledby="related-t">
        <div className="container-x">
          <h2 id="related-t" className="display text-display-s">Complete the treatment</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/x-tend/products/${r.slug}`} className="card group grid h-full grid-cols-[8rem_1fr] items-center gap-6 p-4 pr-7 transition-transform duration-500 ease-(--ease-out-expo) hover:-translate-y-1">
                  <MediaFrame mediaKey={r.media} fit="contain" pad="p-1 scale-125" fallback={r.fuel === "diesel" ? "spray" : r.fuel === "petrol" ? "flow" : "lattice"} className="aspect-square rounded-[1.4rem]" sizes="8rem" />
                  <span>
                    <span className="block text-sm font-medium text-signal">{fuelLabels[r.fuel]}</span>
                    <span className="mt-1 block text-2xl font-medium">{r.name}</span>
                    <span className="mt-1 block text-sm text-ink/65">{r.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={`Get ${p.shortName.toLowerCase()} pricing for your operation.`} />
    </>
  );
}
