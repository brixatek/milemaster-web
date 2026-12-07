import Image from "next/image";
import { resolveMedia } from "@/lib/media";
import { cn } from "@/lib/cn";
import { ArtPanel, type ArtVariant } from "./ArtPanel";

type Props = {
  mediaKey?: string;
  fallback: ArtVariant;
  label?: string;
  index?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** "cover" for photography, "contain" for product cut-outs. */
  fit?: "cover" | "contain";
  /** Padding around "contain" images (Tailwind class). */
  pad?: string;
};

/**
 * Renders a migrated image when it exists in /public, otherwise a designed
 * ArtPanel. Illustrative stock photography is labelled for transparency.
 */
export function MediaFrame({ mediaKey, fallback, label, index, className, sizes = "(min-width: 1024px) 50vw, 100vw", priority, fit = "cover", pad = "p-8" }: Props) {
  const m = resolveMedia(mediaKey);
  // Callers may position the frame absolutely; otherwise it establishes its own context.
  const radius = /(^|\s)rounded/.test(className ?? "") ? "" : "rounded-[1.75rem]";
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className ?? "") ? "" : "relative";
  if (!m) {
    return (
      <div className={cn(positioned, radius, "overflow-hidden", className)}>
        <ArtPanel variant={fallback} label={label} index={index} className="absolute inset-0" />
      </div>
    );
  }
  return (
    <figure className={cn(positioned, radius, "overflow-hidden bg-ink-2", className)}>
      <Image
        src={m.src}
        alt={m.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(fit === "cover" ? "grade object-cover" : cn("object-contain", pad))}
      />
      {m.illustrative && (
        <figcaption className="eyebrow absolute bottom-3 left-3 rounded-full bg-ink/60 px-3 py-1 text-[0.6875rem] text-bone/80 backdrop-blur">Illustrative image</figcaption>
      )}
    </figure>
  );
}
