export type ViewType = "cps" | "spacebar" | "rightclick" | "polling" | "ghosting" | "jitter" | "butterfly" | "kohi" | "reaction" | "menu" | "dragclick" | "doubleclick" | "aim" | "scroll";

export interface HistoryItem {
  id: string;
  timestamp: number;
  testType: string;
  duration: number;
  score: number;
  rating: string;
}

export interface RatingTier {
  label: string;
  min: number;
  max?: number;
  color: string;
}

/* Uniformity pass (2026-12-06): the old tiers were a rainbow
   (cyan/sky/teal/amber/orange/rose/fuchsia) left over from the old
   site. The CPS ladder in PreviewCps/ModuleExtras is a blue ramp
   with a gold top tier, so the alt-test rank labels use that same
   ramp — same ladder, same colours, on every page. */
export const RATING_TIERS: RatingTier[] = [
  { label: "Beginner", min: 0, max: 3, color: "text-[#8494b0]" },
  { label: "Novice", min: 3, max: 5, color: "text-[#a3bce4]" },
  { label: "Average", min: 5, max: 7, color: "text-[#7db1f5]" },
  { label: "Skilled", min: 7, max: 9, color: "text-[#6ea8ff]" },
  { label: "Pro", min: 9, max: 11, color: "text-[#517dff]" },
  { label: "Elite", min: 11, max: 13, color: "text-[#4cc3ff]" },
  { label: "Master", min: 13, max: 16, color: "text-[#b9cdf5]" },
  { label: "Legendary", min: 16, color: "text-[#e3c078]" }
];

export function getRating(cps: number): RatingTier {
  if (cps >= 20) {
    return { label: "⚡ Godlike", min: 20, color: "text-[#e3c078] font-extrabold animate-pulse godlike-glow" };
  }
  let matched = RATING_TIERS[0];
  for (const tier of RATING_TIERS) {
    if (cps >= tier.min) {
      matched = tier;
    }
  }
  return matched;
}

export interface Ripple {
  id: number;
  x: number;
  y: number;
}
