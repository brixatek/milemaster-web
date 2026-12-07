import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex whitespace-nowrap items-center justify-center gap-2.5 rounded-full font-medium tracking-tight transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 min-h-11";

const variants: Record<Variant, string> = {
  primary: "bg-signal text-white shadow-[0_8px_24px_-8px_rgb(211_36_27/0.7),inset_0_1px_0_rgb(255_255_255/0.25)] hover:bg-signal-deep hover:shadow-[0_12px_32px_-8px_rgb(211_36_27/0.8),inset_0_1px_0_rgb(255_255_255/0.25)]",
  secondary: "border border-current/20 bg-current/[0.03] text-current backdrop-blur hover:border-current/50 hover:bg-current/[0.07]",
  ghost: "text-current underline-offset-4 hover:underline px-0!",
  inverse: "bg-white text-ink shadow-[0_8px_24px_-12px_rgb(0_0_0/0.5)] hover:bg-bone",
};
const sizes: Record<Size, string> = { md: "h-11 px-6 text-[0.9375rem]", lg: "h-14 px-8 text-base" };

function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-300 ease-(--ease-out-expo) group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        />
      )}
    </>
  );
}

type Common = { variant?: Variant; size?: Size; arrow?: boolean; className?: string; children: ReactNode };

export function ButtonLink({ variant = "primary", size = "md", arrow = true, className, children, ...rest }: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  );
}

export function Button({ variant = "primary", size = "md", arrow = false, className, children, ...rest }: Common & ComponentProps<"button">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  );
}
