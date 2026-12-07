"use client";

import Link from "next/link";
import { useRef } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type DockEntry =
  | { sep: true }
  | {
      id: string;
      label: string;
      icon: LucideIcon;
      href?: string;
      onClick?: () => void;
      active?: boolean;
      /** For buttons that open a panel. */
      expanded?: boolean;
      controls?: string;
      /** Tailwind classes for a coloured tile (otherwise neutral glass). */
      tone?: string;
      disabled?: boolean;
      /** Replaces the label in the floating tooltip, e.g. "Coming soon". */
      hint?: string;
    };

const RADIUS = 110; // px of pointer influence
const MAX = 0.3; // peak extra scale

/**
 * macOS-style floating dock. Icons swell toward the pointer (mouse only),
 * show a floating label, and mark the active destination with a dot.
 * On touch screens it behaves as a plain bottom tab bar.
 */
export function Dock({ entries, label, className }: { entries: DockEntry[]; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function swell(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    ref.current?.querySelectorAll<HTMLElement>("[data-dock-tile]").forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const t = Math.max(0, 1 - d / RADIUS);
      el.style.setProperty("--s", (1 + MAX * t * t).toFixed(3));
      el.style.setProperty("--lift", `${(t * t * 6).toFixed(1)}px`);
    });
  }
  function rest() {
    ref.current?.querySelectorAll<HTMLElement>("[data-dock-tile]").forEach((el) => {
      el.style.setProperty("--s", "1");
      el.style.setProperty("--lift", "0px");
    });
  }

  return (
    <nav aria-label={label} className={cn("fixed bottom-3 left-1/2 z-50 -translate-x-1/2 sm:bottom-5", className)}>
      <div
        ref={ref}
        onPointerMove={swell}
        onPointerLeave={rest}
        className="on-dark flex items-end gap-1 rounded-[1.75rem] bg-ink/75 p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.75),0_0_0_1px_rgb(255_255_255/0.1)] backdrop-blur-2xl backdrop-saturate-150 [--dock:2.25rem] min-[420px]:gap-1.5 min-[420px]:p-2 min-[420px]:[--dock:2.6rem] sm:gap-2 sm:p-2.5 sm:[--dock:3rem]"
      >
        {entries.map((e, i) => {
          if ("sep" in e) return <span key={`sep-${i}`} aria-hidden className="mx-0.5 h-8 w-px self-center bg-bone/15" />;
          const Icon = e.icon;
          const tile = cn(
            "relative grid size-(--dock) place-items-center rounded-2xl text-bone shadow-[inset_0_1px_0_rgb(255_255_255/0.14)] transition-[transform,background-color,box-shadow] duration-200 ease-out [transform-origin:50%_100%] [transform:translateY(calc(var(--lift,0px)*-1))_scale(var(--s,1))]",
            e.tone ?? "bg-bone/[0.09] hover:bg-bone/[0.16]",
            e.active && "shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.55)]",
            e.expanded && "bg-bone/25",
            e.disabled && "cursor-not-allowed opacity-55",
          );
          const inner = (
            <>
              <Icon className="size-5 min-[420px]:size-[1.35rem] sm:size-6" strokeWidth={1.7} aria-hidden />
              {e.active && <span aria-hidden className="absolute -bottom-2 left-1/2 size-1 -translate-x-1/2 rounded-full bg-signal-bright" />}
            </>
          );
          return (
            <div key={e.id} className="group relative">
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-full left-1/2 mb-5 -translate-x-1/2 translate-y-1 rounded-full bg-ink/95 px-3 py-1.5 text-sm font-medium whitespace-nowrap text-bone opacity-0 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.7),0_0_0_1px_rgb(255_255_255/0.12)] transition-[opacity,transform] duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-sm:hidden"
              >
                {e.hint ?? e.label}
              </span>
              {e.href && !e.disabled ? (
                <Link href={e.href} data-dock-tile aria-label={e.label} aria-current={e.active ? "page" : undefined} className={tile}>
                  {inner}
                </Link>
              ) : (
                <button
                  type="button"
                  data-dock-tile
                  id={e.id}
                  aria-label={e.hint ? `${e.label} — ${e.hint}` : e.label}
                  aria-expanded={e.controls ? !!e.expanded : undefined}
                  aria-controls={e.controls}
                  aria-disabled={e.disabled || undefined}
                  onClick={e.disabled ? undefined : e.onClick}
                  className={tile}
                >
                  {inner}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
