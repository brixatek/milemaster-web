"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Nav list with a highlight pill that glides to whichever `li[data-nav]` is
 * hovered or focused, and fades out when the pointer leaves.
 */
export function SlidingList({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);

  function move(e: { target: EventTarget }) {
    const li = (e.target as HTMLElement).closest?.("li[data-nav]");
    const list = ref.current;
    if (!li || !list) return setBox(null);
    const a = list.getBoundingClientRect();
    const b = li.getBoundingClientRect();
    setBox({ x: b.left - a.left, w: b.width });
  }

  return (
    <ul ref={ref} onMouseOver={move} onFocus={move} onMouseLeave={() => setBox(null)} onBlur={() => setBox(null)} className={cn("relative flex items-center", className)}>
      <span
        aria-hidden
        className={cn("pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-bone/12 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] transition-[transform,width,opacity] duration-300 ease-(--ease-out-expo)", box ? "opacity-100" : "opacity-0")}
        style={{ transform: `translateX(${box?.x ?? 0}px)`, width: box?.w ?? 0 }}
      />
      {children}
    </ul>
  );
}
