import logo from "@/assets/ekatrit-logo.jpg?url";
import hero from "@/assets/onboarding-family.jpg?url";
import portrait from "@/assets/officer-portrait.jpg?url";

function url(mod: string | { default: string }): string {
  return typeof mod === "string" ? mod : mod.default;
}

export const images = {
  /** Official EKATRIT lockup — use this file only. */
  logo: url(logo),
  hero: url(hero),
  portrait: url(portrait),
} as const;
