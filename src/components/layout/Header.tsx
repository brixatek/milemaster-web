"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, BadgeCheck, Blocks, Building2, LayoutGrid, MessageSquareText, Package, Search, Wrench, type LucideIcon } from "lucide-react";
import { primaryNav } from "@/config/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { Dock, type DockEntry } from "@/components/ui/Dock";
import { SearchDialog, OPEN_SEARCH_EVENT } from "./SearchDialog";

const groupIcons: Record<string, LucideIcon> = {
  Products: Package,
  Solutions: Blocks,
  Services: Wrench,
  Evidence: BadgeCheck,
  Company: Building2,
};

/** X-Tend navigation: a logo chip up top and a floating dock; each section pops a card above the dock. */
export function Header() {
  const pathname = usePathname();
  const baseId = useId();
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI on route change
    setOpenIdx(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape and outside click close the open card
  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        document.getElementById(`${baseId}-trigger-${openIdx}`)?.focus();
        setOpenIdx(null);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpenIdx(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [openIdx, baseId]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const entries: DockEntry[] = [
    { id: `${baseId}-all`, label: "All businesses", icon: LayoutGrid, href: "/" },
    { sep: true },
    ...primaryNav.map((g, i): DockEntry => ({
      id: `${baseId}-trigger-${i}`,
      label: g.label,
      icon: groupIcons[g.label] ?? Package,
      controls: `${baseId}-panel-${i}`,
      expanded: openIdx === i,
      active: isActive(g.href),
      onClick: () => setOpenIdx((cur) => (cur === i ? null : i)),
    })),
    { sep: true },
    { id: `${baseId}-search`, label: "Search the site", icon: Search, onClick: () => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT)) },
    { id: `${baseId}-quote`, label: "Request a quote", icon: MessageSquareText, href: "/x-tend/request-a-quote", tone: "bg-signal hover:bg-signal-deep", active: pathname === "/x-tend/request-a-quote" },
  ];

  return (
    <>
      <header className="on-dark pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 text-bone sm:px-5 sm:pt-4">
        <a href="#main" className="pointer-events-auto sr-only z-[60] rounded-full bg-signal px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2">
          Skip to content
        </a>
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4">
          <Link
            href="/x-tend"
            aria-label="X-Tend by Milemaster — home"
            className={cn("pointer-events-auto flex h-14 items-center rounded-full px-5 backdrop-blur-xl transition-[background-color,box-shadow] duration-500", scrolled ? "bg-ink/80 shadow-[0_16px_40px_-18px_rgb(0_0_0/0.7),inset_0_0_0_1px_rgb(255_255_255/0.1)]" : "bg-ink/25 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]")}
          >
            <Logo />
          </Link>
          <Link
            href="/x-tend/request-a-quote"
            className="pointer-events-auto hidden h-14 items-center gap-2 rounded-full bg-signal px-7 text-[0.9375rem] font-medium text-white shadow-[0_12px_32px_-12px_rgb(211_36_27/0.9),inset_0_1px_0_rgb(255_255_255/0.3)] transition-[background-color,transform] hover:bg-signal-deep active:scale-[0.97] md:inline-flex"
          >
            Request a quote <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </header>

      <div ref={wrap} className="on-dark">
        {/* Pop-up section cards, anchored above the dock */}
        {primaryNav.map((group, i) => (
          <div
            key={group.label}
            id={`${baseId}-panel-${i}`}
            role="region"
            aria-labelledby={`${baseId}-trigger-${i}`}
            hidden={openIdx !== i}
            className="fixed bottom-[5.75rem] left-1/2 z-50 w-[min(44rem,calc(100vw-1.5rem))] -translate-x-1/2 overflow-hidden rounded-[2rem] bg-ink text-bone shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85),inset_0_0_0_1px_rgb(255_255_255/0.1)] [animation:pop-up_.4s_var(--ease-out-expo)_both] sm:bottom-[6.75rem]"
          >
            <div className="grid max-h-[70svh] overflow-y-auto md:grid-cols-[0.9fr_1.3fr]">
              <div className="relative isolate overflow-hidden bg-signal/10 p-7">
                <div aria-hidden className="absolute -bottom-1/3 -left-1/4 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.45),transparent)] blur-2xl" />
                <p className="text-sm font-medium text-signal-bright">{group.label}</p>
                <p className="font-display mt-3 text-2xl leading-snug font-semibold tracking-tight">{group.intro}</p>
                <Link href={group.href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-bone px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-signal hover:text-white">
                  View all {group.label.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
              <ul className="p-2">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="group flex items-start justify-between gap-4 rounded-2xl p-4 transition-colors hover:bg-bone/[0.07]">
                      <span>
                        <span className="block font-medium">{l.label}</span>
                        {l.description && <span className="mt-0.5 block text-sm text-bone/60">{l.description}</span>}
                      </span>
                      <ArrowUpRight aria-hidden className="mt-1 size-4 shrink-0 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <Dock entries={entries} label="X-Tend primary" />
      </div>
      <SearchDialog hideTrigger />
    </>
  );
}
