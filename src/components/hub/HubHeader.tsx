"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Home, Info, Phone } from "lucide-react";
import { MilemasterLogo } from "@/components/ui/Logo";
import { Dock, type DockEntry } from "@/components/ui/Dock";
import { businesses } from "@/config/businesses";
import { cn } from "@/lib/cn";

/** Milemaster hub navigation: a logo chip up top and a floating dock where every business is its own icon. */
export function HubHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const entries: DockEntry[] = [
    { id: "dock-home", label: "Home", icon: Home, href: "/", active: pathname === "/" },
    { sep: true },
    ...businesses.map((b): DockEntry => ({
      id: `dock-${b.slug}`,
      label: b.name,
      icon: b.icon,
      href: b.status === "live" ? b.href : undefined,
      disabled: b.status !== "live",
      hint: b.status === "live" ? undefined : "Coming soon",
      tone: b.accent.badge,
      active: b.status === "live" && (pathname === b.href || pathname.startsWith(`${b.href}/`)),
    })),
    { sep: true },
    { id: "dock-about", label: "About us", icon: Info, href: "/#about" },
    { id: "dock-contact", label: "Contact", icon: Phone, href: "/#contact" },
  ];

  return (
    <>
      <header className="on-dark pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 text-bone sm:px-5 sm:pt-4">
        <a href="#main" className="pointer-events-auto sr-only z-[60] rounded-full bg-signal px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2">Skip to content</a>
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Milemaster Integrated Services — home"
            className={cn("pointer-events-auto flex h-14 items-center rounded-full px-5 backdrop-blur-xl transition-[background-color,box-shadow] duration-500", scrolled ? "bg-ink/80 shadow-[0_16px_40px_-18px_rgb(0_0_0/0.7),inset_0_0_0_1px_rgb(255_255_255/0.1)]" : "bg-ink/25 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.09)]")}
          >
            <MilemasterLogo />
          </Link>
          <Link
            href="/#contact"
            className="pointer-events-auto hidden h-14 items-center gap-2 rounded-full bg-signal px-7 text-[0.9375rem] font-medium text-white shadow-[0_12px_32px_-12px_rgb(211_36_27/0.9),inset_0_1px_0_rgb(255_255_255/0.3)] transition-[background-color,transform] hover:bg-signal-deep active:scale-[0.97] md:inline-flex"
          >
            Get in Touch <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </header>
      <Dock entries={entries} label="Primary" />
    </>
  );
}
