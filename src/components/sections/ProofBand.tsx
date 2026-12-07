import { Counter } from "@/components/ui/Counter";
import { proofPoints } from "@/content/evidence";

/** Verified figures only — each is traceable to the legacy site (see docs). */
export function ProofBand() {
  return (
    <section aria-label="Key figures" className="relative z-10 -mt-px bg-paper pt-6 pb-4 md:pt-10">
      <div className="container-x">
      <dl className="card grid grid-cols-2 overflow-hidden lg:grid-cols-4">
        {proofPoints.map((p, i) => (
          <div key={p.label} className="flex flex-col border-ink/8 p-7 max-lg:odd:border-r lg:border-r lg:p-10 lg:last:border-r-0 max-lg:[&:nth-child(-n+2)]:border-b" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
            <dt className="order-2 mt-3 max-w-[22ch] text-sm leading-snug text-ink/65">{p.label}</dt>
            <dd className="display order-1 text-[clamp(2.5rem,1.6rem+3vw,4.5rem)] text-ink">
              <Counter value={p.value} decimals={"decimals" in p ? p.decimals : 0} suffix={"suffix" in p ? p.suffix : ""} />
            </dd>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}
