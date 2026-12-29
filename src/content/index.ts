import { images as imageManifest } from "./site";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "./types";
import { de } from "./de";
import { en } from "./en";

const dictionaries: Record<Locale, Dictionary> = { de, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export { site, images, workGroups, workHighlights, workContext, workCaption } from "./site";
export type * from "./types";

/** Source and alternative text of an image, for client components. */
export function picture(id: string, locale: "de" | "en"): { src: string; alt: string } {
  const a = imageManifest[id];
  if (!a?.src) throw new Error(`Unknown image: ${id}`);
  return { src: a.src, alt: a.alt[locale] };
}
