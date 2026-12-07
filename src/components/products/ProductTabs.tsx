"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Item = { id: string; label: string };

/** Sticky section navigation with scroll-spy. */
export function ProductTabs({ items, ctaHref }: { items: Item[]; ctaHref: string }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <div className="sticky top-[5.25rem] z-30 mt-10 px-3 sm:px-5">
      <nav aria-label="Product sections" className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 rounded-full bg-paper/80 p-1.5 pl-2 shadow-[0_12px_32px_-16px_rgb(12_14_17/0.3),0_0_0_1px_rgb(12_14_17/0.07)] backdrop-blur-xl">
        <ol className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none]">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? "true" : undefined}
                className={cn("block rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors", active === i.id ? "bg-ink text-bone" : "text-ink/65 hover:bg-ink/[0.06] hover:text-ink")}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ol>
        <Link href={ctaHref} className="hidden shrink-0 rounded-full bg-signal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-signal-deep sm:block">
          Request a quote
        </Link>
      </nav>
    </div>
  );
}
