import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { resolveMedia } from "@/lib/media";
import { SprayField } from "./SprayField";

const fuels = ["Diesel", "Petrol", "Ethanol blends", "Engine oils", "Stored fuel", "Generators", "Marine", "Heavy plant"];

export function HomeHero() {
  const range = resolveMedia("hero-product");
  return (
    <section className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-bone">
      {/* Aurora */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-[30%] left-[35%] size-[80vw] max-w-[1100px] rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.45),transparent)] blur-3xl" />
        <div className="absolute top-[30%] -right-[15%] size-[55vw] rounded-full bg-[radial-gradient(closest-side,rgb(233_162_59/0.22),transparent)] blur-3xl" />
        <div className="absolute -bottom-[25%] -left-[10%] size-[50vw] rounded-full bg-[radial-gradient(closest-side,rgb(120_20_14/0.5),transparent)] blur-3xl" />
        <div className="blueprint absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_60%_40%,black,transparent)]" />
      </div>
      <SprayField />

      <div className="container-x relative grid flex-1 items-center gap-14 pt-[calc(var(--header-h)+3.5rem)] pb-20 xl:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full bg-bone/[0.07] py-1.5 pr-4 pl-1.5 text-sm text-bone/85 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] [animation:fade-up_.9s_var(--ease-out-expo)_both]">
            <span className="shrink-0 rounded-full bg-signal px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-white">X-Tend</span>
            Fuel &amp; lubricant conditioning<span className="hidden sm:inline"> · supplied by Milemaster</span>
          </p>
          <h1 className="display mt-8 text-display-xl">
            <span className="block [animation:rise_1s_var(--ease-out-expo)_.08s_both]">Stop paying for</span>
            <span className="block [animation:rise_1s_var(--ease-out-expo)_.16s_both]">fuel that</span>
            <span className="text-gradient block pb-[0.08em] [animation:rise_1s_var(--ease-out-expo)_.24s_both]">never burns.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lead leading-relaxed text-bone/75 [animation:fade-up_1s_var(--ease-out-expo)_.36s_both]">
            X-Tend conditioners dissolve combustion deposits, restore fuel lubricity and stabilise lubricants, aimed at recovering the 15–18% of operating margin lost to poor fuel.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 [animation:fade-up_1s_var(--ease-out-expo)_.44s_both]">
            <ButtonLink href="/x-tend/products" size="lg">Explore the range</ButtonLink>
            <ButtonLink href="/x-tend/tests-and-testimonials" variant="secondary" size="lg">See the field tests</ButtonLink>
          </div>
        </div>

        {range && (
          <figure className="relative hidden xl:block [animation:fade-up_1.1s_var(--ease-out-expo)_.3s_both]">
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] bg-signal/20 blur-3xl" />
            <div className="glass overflow-hidden rounded-[2.25rem] p-3">
              <div className="rounded-[1.6rem] bg-[radial-gradient(120%_90%_at_50%_0%,rgb(255_255_255/0.1),rgb(255_255_255/0.02))] p-8 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]">
                <Image src={range.src} alt={range.alt} width={range.width} height={range.height} priority sizes="36vw" className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" />
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-[1.4rem] bg-bone/[0.06] p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]">
                  <dt className="text-sm text-bone/60">Cetane gain · diesel</dt>
                  <dd className="display mt-2 text-4xl">+4–7<span className="ml-1.5 text-base font-medium text-signal-bright">pts</span></dd>
                </div>
                <div className="rounded-[1.4rem] bg-bone/[0.06] p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]">
                  <dt className="text-sm text-bone/60">Fuel economy · petrol</dt>
                  <dd className="display mt-2 text-4xl">≤7.9<span className="ml-1.5 text-base font-medium text-signal-bright">%</span></dd>
                </div>
              </dl>
            </div>
            <figcaption className="mt-4 flex items-center gap-2 pl-3 text-sm text-bone/50">
              <ArrowUpRight className="size-3.5" aria-hidden /> The X-Tend range
            </figcaption>
          </figure>
        )}
      </div>

      <div className="relative pb-6">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]" aria-hidden>
          <div className="flex shrink-0 animate-[marquee_40s_linear_infinite] gap-3 pr-3">
            {[...fuels, ...fuels].map((f, i) => (
              <span key={i} className="rounded-full bg-bone/[0.06] px-5 py-2 text-sm whitespace-nowrap text-bone/70 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.09)]">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
