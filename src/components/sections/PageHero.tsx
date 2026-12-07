import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/cn";

type Props = {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  size?: "l" | "m";
};

/** Dark editorial page header shared by every internal page. */
export function PageHero({ crumbs, eyebrow, title, intro, aside, children, size = "l" }: Props) {
  return (
    <section className="on-dark relative isolate overflow-hidden rounded-b-[2.5rem] bg-ink text-bone md:rounded-b-[3.5rem]">
      <div aria-hidden className="absolute -top-1/2 left-1/3 -z-10 size-[70vw] max-w-[1000px] rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.38),transparent)] blur-3xl" />
      <div aria-hidden className="absolute top-0 -right-1/4 -z-10 size-[45vw] rounded-full bg-[radial-gradient(closest-side,rgb(233_162_59/0.16),transparent)] blur-3xl" />
      <div aria-hidden className="blueprint absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="container-x pt-[calc(var(--header-h)+2.5rem)] pb-14 md:pt-[calc(var(--header-h)+4rem)] md:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className={cn("grid-12 mt-10 gap-y-10 md:mt-14", aside && "items-end")}>
          <div className={cn("col-span-12", aside ? "lg:col-span-7" : "lg:col-span-10")}>
            {eyebrow && <p className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full bg-bone/[0.07] py-1.5 pr-4 pl-3 text-[0.8125rem] text-bone/85 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]"><span aria-hidden className="size-1.5 rounded-full bg-signal" />{eyebrow}</p>}
            <h1 className={cn("display", size === "l" ? "text-display-l" : "text-display-m")}>{title}</h1>
            {intro && <div className="mt-7 max-w-2xl text-lead leading-relaxed text-bone/75">{intro}</div>}
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="col-span-12 lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
