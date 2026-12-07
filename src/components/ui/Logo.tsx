import Image from "next/image";
import { brand } from "@/config/site";
import { cn } from "@/lib/cn";

/** Brand wordmark. Uses `brand.logoSrc` when configured, otherwise a typographic mark. */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  if (brand.logoSrc) {
    return <Image src={brand.logoSrc} alt={brand.name} width={140} height={40} className={cn("h-9 w-auto", className)} priority />;
  }
  return (
    <span className={cn("inline-flex items-baseline gap-2 select-none", className)}>
      <span
        aria-hidden
        className="font-display text-[1.75rem] leading-none font-bold text-signal"
      >
        {brand.wordmark.mark}
      </span>
      <span
        aria-hidden
        className={cn("font-display -ml-1.5 text-[1.15rem] leading-none font-bold tracking-[0.12em]", tone === "light" ? "text-bone" : "text-ink")}
      >
        -{brand.wordmark.rest}
      </span>
      <span className="sr-only">{brand.name}</span>
    </span>
  );
}

/** Group wordmark for the Milemaster hub. */
export function MilemasterLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span aria-hidden className="grid size-8 place-items-center rounded-xl bg-signal font-display text-lg leading-none font-bold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]">M</span>
      <span aria-hidden className="font-display text-[1.15rem] leading-none font-semibold tracking-tight">Milemaster</span>
      <span className="sr-only">Milemaster Integrated Services</span>
    </span>
  );
}
