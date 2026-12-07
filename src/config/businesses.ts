import { Fuel, Sun, type LucideIcon } from "lucide-react";

/**
 * Every business shown on the Milemaster home page.
 *
 * To add one: add an entry here, build its pages under `src/app/<slug>/`, and
 * set `status: "live"`. Entries marked `soon` render as non-clickable
 * "Coming soon" tiles. Each live business owns its own layout, navigation and
 * URL namespace (`/x-tend/...`, `/renewable-energy/...`).
 */
export type Business = {
  slug: string;
  name: string;
  /** Short line shown on the tile. */
  tagline: string;
  description: string;
  href: string;
  status: "live" | "soon";
  icon: LucideIcon;
  /** Tailwind classes for the icon badge and the tile glow. */
  accent: { badge: string; glow: string };
  /** Key facts shown on a live tile (must be verifiable). */
  highlights?: string[];
  /** Candidate photo paths under /public, first existing file wins. Falls back to a designed panel. */
  images?: string[];
};

export const businesses: Business[] = [
  {
    slug: "x-tend",
    name: "X-Tend",
    tagline: "Fuel & lubricant conditioning",
    description: "US-formulated diesel, petrol and oil conditioners, fuel storage programmes and remote fuel monitoring for vehicles, fleets and facilities.",
    href: "/x-tend",
    status: "live",
    icon: Fuel,
    accent: { badge: "bg-signal text-white", glow: "from-signal/30" },
    highlights: ["3 conditioners", "Fuel storage", "Remote monitoring"],
    images: ["/media/hub/x-tend.jpg"],
  },
  {
    slug: "renewable-energy",
    name: "Renewable Energy",
    tagline: "Clean, reliable energy",
    description: "Clean power solutions for businesses, facilities and remote operations.",
    href: "/renewable-energy",
    status: "soon",
    icon: Sun,
    accent: { badge: "bg-amber text-ink", glow: "from-amber/30" },
    images: ["/media/hub/renewable-energy.jpg"],
  },
];
