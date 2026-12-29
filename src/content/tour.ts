import type { Locale } from "@/lib/i18n";

/**
 * Showroom tour (29.12.2026). Rooms and neighbours follow the planning dossier.
 * All positions are percentages of the picture (x, y) or of the overview (plan).
 */
export type TourStop = {
  /** Zone id as in showroom.zones; several views can share one zone. */
  zone: string;
  image: string;
  /** Second picture from the same position, e.g. an opened cabinet wall. */
  open?: { image: string; x: number; y: number; swap: "office" | "consultation" };
  plan: [number, number];
  /** Horizontal starting point on narrow screens, 0 to 1. */
  focus?: number;
  exits: { to: string; x: number; y: number; view?: "closer" }[];
};

export const TOUR_START = "entrance";

export const tourStops: Record<string, TourStop> = {
  entrance: { zone: "entrance", image: "sr-eingang", plan: [54, 65], focus: 0.45, exits: [{ to: "wine", x: 17, y: 58 }, { to: "library", x: 50, y: 66 }, { to: "coats", x: 86, y: 60 }] },
  coats: { zone: "entrance", image: "sr-garderobe", plan: [58, 60], exits: [{ to: "library", x: 9, y: 70 }, { to: "entrance", x: 52, y: 86 }] },
  wine: { zone: "wine", image: "sr-weinkeller", plan: [47.5, 66], focus: 0.55, exits: [{ to: "library", x: 93, y: 76 }, { to: "entrance", x: 32, y: 82 }] },
  library: { zone: "library", image: "sr-materialbibliothek", plan: [47, 46], exits: [{ to: "office", x: 7, y: 60 }, { to: "kitchen-2", x: 93, y: 62 }, { to: "entrance", x: 30, y: 82 }] },
  "kitchen-2": { zone: "kitchen-2", image: "sr-kueche-dunkel", plan: [60, 42], focus: 0.45, exits: [{ to: "library", x: 9, y: 72 }, { to: "island", x: 46, y: 86, view: "closer" }, { to: "consultation", x: 88, y: 86 }] },
  island: { zone: "kitchen-2", image: "sr-kueche-ansicht", plan: [66, 47], focus: 0.7, exits: [{ to: "kitchen-2", x: 38, y: 82 }, { to: "consultation", x: 89, y: 77 }] },
  consultation: { zone: "consultation", image: "sr-beratung-geschlossen", open: { image: "sr-beratung-offen", x: 50, y: 27, swap: "consultation" }, plan: [65, 57], focus: 0.52, exits: [{ to: "kitchen-2", x: 24, y: 83 }, { to: "entrance", x: 74, y: 82 }] },
  office: { zone: "office", image: "sr-buero-geschlossen", open: { image: "sr-buero-offen", x: 50, y: 89, swap: "office" }, plan: [35.5, 64], exits: [{ to: "library", x: 5, y: 72 }, { to: "wardrobe", x: 95, y: 72 }] },
  wardrobe: { zone: "wardrobe", image: "sr-ankleide", plan: [33, 52], exits: [{ to: "office", x: 27, y: 83 }, { to: "bedroom", x: 83, y: 74 }] },
  bedroom: { zone: "bedroom", image: "sr-schlafzimmer", plan: [18, 54], exits: [{ to: "bath", x: 16, y: 58 }, { to: "wardrobe", x: 82, y: 66 }, { to: "kitchen-1", x: 50, y: 86 }] },
  "kitchen-1": { zone: "kitchen-1", image: "sr-kueche-hell", plan: [22, 74], exits: [{ to: "utility", x: 7, y: 66 }, { to: "shower", x: 24, y: 83 }, { to: "bedroom", x: 76, y: 82 }] },
  utility: { zone: "utility", image: "sr-reduit", plan: [12, 85], exits: [{ to: "kitchen-1", x: 50, y: 86 }] },
  shower: { zone: "shower", image: "sr-dusche", plan: [9.5, 70], focus: 0.45, exits: [{ to: "bath", x: 14, y: 72 }, { to: "kitchen-1", x: 50, y: 86 }] },
  bath: { zone: "bath", image: "sr-bad-raum", plan: [6.3, 57], focus: 0.4, exits: [{ to: "bedroom", x: 40, y: 86 }, { to: "shower", x: 68, y: 80 }] },
};

export type TourText = {
  headline: string;
  text: string;
  hint: string;
  hintTouch: string;
  views: Record<string, string>;
  closer: string;
  goTo: string;
  keep: string;
  kept: string;
  seen: (n: number, all: number) => string;
  done: string;
  planLabel: string;
  basketEmpty: string;
  basket: string;
  remove: string;
  ask: string;
  message: string;
  teaser: string;
};

export const tourText: Record<Locale, TourText> = {
  de: {
    headline: "Kommen Sie herein.",
    text: "Gehen Sie von Raum zu Raum, öffnen Sie die Schrankwände und merken Sie sich, was Ihnen gefällt.",
    hint: "Auf einen Punkt klicken, um weiterzugehen.",
    hintTouch: "Zur Seite wischen, um sich umzusehen. Auf einen Punkt tippen, um weiterzugehen.",
    views: { entrance: "Eingang", coats: "Garderobe", island: "An der Insel" },
    closer: "Näher zur Insel",
    goTo: "Weiter zu",
    keep: "Merken",
    kept: "Gemerkt",
    seen: (n, all) => `${n} von ${all} Räumen gesehen`,
    done: "Sie haben alle Räume gesehen.",
    planLabel: "Räume im Überblick",
    basketEmpty: "Noch nichts gemerkt.",
    basket: "Das gefällt Ihnen",
    remove: "entfernen",
    ask: "Mit dieser Auswahl anfragen",
    message: "Im Rundgang gemerkt:",
    teaser: "Rundgang starten",
  },
  en: {
    headline: "Come on in.",
    text: "Walk from room to room, open the cabinet walls and keep what you like.",
    hint: "Click a point to walk on.",
    hintTouch: "Swipe sideways to look around. Tap a point to walk on.",
    views: { entrance: "Entrance", coats: "Coats", island: "At the island" },
    closer: "Closer to the island",
    goTo: "On to",
    keep: "Keep",
    kept: "Kept",
    seen: (n, all) => `${n} of ${all} rooms seen`,
    done: "You have seen every room.",
    planLabel: "Rooms at a glance",
    basketEmpty: "Nothing kept yet.",
    basket: "What you like",
    remove: "remove",
    ask: "Enquire with this selection",
    message: "Kept during the tour:",
    teaser: "Start the tour",
  },
};
