import { ButtonLink } from "@/components/ui/Button";
import { company } from "@/config/site";

/** Closing call-to-action, used at the foot of internal pages. */
export function CtaBand({ title = "Talk to a fuel specialist.", body, quoteLabel = "Request a quote" }: { title?: string; body?: string; quoteLabel?: string }) {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
      <div className="on-dark relative isolate grid-12 items-end gap-y-8 overflow-hidden rounded-[2.5rem] bg-ink p-8 text-bone md:rounded-[3rem] md:p-16">
        <div aria-hidden className="absolute -right-1/4 -bottom-3/4 -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.45),transparent)] blur-3xl" />
        <div className="col-span-12 lg:col-span-8" data-reveal>
          <p className="eyebrow text-signal-bright">Next step</p>
          <h2 className="display mt-5 text-display-m">{title}</h2>
          <p className="mt-6 max-w-2xl text-lead text-bone/70">
            {body ?? "Tell us what you run, what it burns and how much. We'll recommend a treatment programme and help you set up a before-and-after measurement."}
          </p>
        </div>
        <div className="col-span-12 flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end" data-reveal>
          <ButtonLink href="/x-tend/request-a-quote" size="lg">{quoteLabel}</ButtonLink>
          <ButtonLink href={company.phones[0].href} variant="secondary" size="lg" arrow={false}>
            Call us
          </ButtonLink>
        </div>
      </div>
      </div>
    </section>
  );
}
