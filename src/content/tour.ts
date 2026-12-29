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
  open?: { image: string; x: number; y: number; swap: "office" | "consultation" | "doors" };
  plan: [number, number];
  /** Horizontal starting point on narrow screens, 0 to 1. */
  focus?: number;
  exits: { to: string; x: number; y: number }[];
};

export const TOUR_START = "entrance";

export const tourStops: Record<string, TourStop> = {
  entrance: { zone: "entrance", image: "tour-entrance", plan: [54, 65], focus: 0.45, exits: [{ to: "wine", x: 17, y: 58 }, { to: "library", x: 50, y: 66 }, { to: "coats", x: 86, y: 60 }] },
  coats: { zone: "entrance", image: "sr-garderobe", plan: [58, 60], exits: [{ to: "library", x: 9, y: 70 }, { to: "entrance", x: 52, y: 86 }] },
  wine: { zone: "wine", image: "tour-wine", plan: [47.5, 66], focus: 0.55, exits: [{ to: "library", x: 93, y: 78 }, { to: "entrance", x: 30, y: 84 }] },
  library: { zone: "library", image: "tour-library", plan: [47, 46], exits: [{ to: "office", x: 7, y: 58 }, { to: "passage", x: 16, y: 84 }, { to: "kitchen-2", x: 93, y: 58 }, { to: "entrance", x: 82, y: 86 }] },
  passage: { zone: "wardrobe", image: "tour-doors", open: { image: "tour-doors-open", x: 50, y: 12, swap: "doors" }, plan: [41, 45], exits: [{ to: "office", x: 30, y: 44 }, { to: "wardrobe", x: 70, y: 44 }, { to: "library", x: 50, y: 86 }] },
  "kitchen-2": { zone: "kitchen-2", image: "tour-kitchen-2", plan: [60, 42], focus: 0.45, exits: [{ to: "library", x: 9, y: 72 }, { to: "island", x: 46, y: 86 }, { to: "consultation", x: 88, y: 86 }] },
  island: { zone: "kitchen-2", image: "sr-kueche-ansicht", plan: [66, 47], focus: 0.7, exits: [{ to: "kitchen-2", x: 38, y: 82 }, { to: "consultation", x: 89, y: 77 }] },
  consultation: { zone: "consultation", image: "tour-consultation", open: { image: "tour-consultation-open", x: 50, y: 25, swap: "consultation" }, plan: [65, 57], focus: 0.52, exits: [{ to: "kitchen-2", x: 22, y: 86 }, { to: "entrance", x: 74, y: 86 }, { to: "office", x: 94, y: 70 }] },
  office: { zone: "office", image: "tour-office", open: { image: "tour-office-open", x: 50, y: 89, swap: "office" }, plan: [35.5, 64], exits: [{ to: "library", x: 5, y: 72 }, { to: "wardrobe", x: 95, y: 72 }] },
  wardrobe: { zone: "wardrobe", image: "tour-wardrobe", plan: [33, 52], exits: [{ to: "office", x: 26, y: 85 }, { to: "bedroom", x: 84, y: 76 }] },
  bedroom: { zone: "bedroom", image: "tour-bedroom", plan: [18, 54], exits: [{ to: "bath", x: 16, y: 58 }, { to: "wardrobe", x: 82, y: 66 }, { to: "cabinets", x: 50, y: 87 }] },
  cabinets: { zone: "bedroom", image: "tour-cabinets", plan: [19, 64], exits: [{ to: "kitchen-1", x: 20, y: 86 }, { to: "bath", x: 70, y: 50 }, { to: "bedroom", x: 84, y: 84 }] },
  "kitchen-1": { zone: "kitchen-1", image: "tour-kitchen-1", plan: [22, 74], exits: [{ to: "utility", x: 7, y: 68 }, { to: "shower", x: 24, y: 86 }, { to: "cabinets", x: 76, y: 86 }] },
  utility: { zone: "utility", image: "sr-reduit", plan: [12, 85], exits: [{ to: "kitchen-1", x: 50, y: 86 }] },
  shower: { zone: "shower", image: "sr-dusche", plan: [9.5, 70], focus: 0.45, exits: [{ to: "wc", x: 88, y: 60 }, { to: "bath", x: 14, y: 62 }, { to: "kitchen-1", x: 50, y: 88 }] },
  wc: { zone: "shower", image: "sr-wc", plan: [8.5, 74], exits: [{ to: "shower", x: 50, y: 89 }] },
  bath: { zone: "bath", image: "tour-bath", plan: [6.3, 57], focus: 0.4, exits: [{ to: "vanity", x: 14, y: 56 }, { to: "bedroom", x: 42, y: 87 }, { to: "shower", x: 72, y: 60 }] },
  vanity: { zone: "bath", image: "sr-waschtisch", plan: [7.5, 54], exits: [{ to: "bath", x: 50, y: 90 }] },
};

/**
 * Camera moves. "a>b" leads from room a to room b; "+" marks the opened state.
 * Every clip starts and ends on the exact picture of its two rooms, and each
 * one also exists backwards (b-a). Steps without a clip zoom and fade.
 */
const pairs = ["entrance>library", "entrance>wine", "library>kitchen-2", "library>office", "kitchen-2>consultation", "consultation>consultation+", "consultation+>office", "office>office+", "office+>wardrobe", "wardrobe>bedroom", "bedroom>bath", "bedroom>cabinets", "cabinets>kitchen-1", "passage>passage+"];
const file = (from: string, to: string) => `${from}-${to}`.replaceAll("+", "-open");
export const tourClips: Record<string, string> = Object.fromEntries(
  pairs.flatMap((p) => {
    const [a, b] = p.split(">");
    return [
      [p, file(a, b)],
      [`${b}>${a}`, file(b, a)],
    ];
  }),
);

/** The film: rooms in order; "+" opens the wall of the room before. */
export const tourFilm = ["entrance", "library", "kitchen-2", "consultation", "+", "office", "+", "wardrobe", "bedroom", "bath", "bedroom", "cabinets", "kitchen-1"];

/** The complete original behind each widescreen frame of the tour. */
export const tourFull: Record<string, string> = {
  "tour-entrance": "sr-eingang",
  "tour-library": "sr-materialbibliothek",
  "tour-kitchen-2": "sr-kueche-dunkel",
  "tour-consultation": "sr-beratung-geschlossen",
  "tour-consultation-open": "sr-beratung-offen",
  "tour-office": "sr-buero-geschlossen",
  "tour-office-open": "sr-buero-offen",
  "tour-wardrobe": "sr-ankleide",
  "tour-bedroom": "sr-schlafzimmer",
  "tour-kitchen-1": "sr-kueche-hell",
  "tour-bath": "sr-bad-raum",
  "tour-wine": "sr-weinkeller",
  "tour-cabinets": "sr-schrankwand",
  "tour-doors": "sr-tueren",
  "tour-doors-open": "sr-tueren-offen",
};

export type TourText = {
  headline: string;
  text: string;
  hint: string;
  hintTouch: string;
  views: Record<string, string>;
  doors: { open: string; close: string };
  film: { start: string; resume: string; again: string; pause: string; full: string; exitFull: string; label: string };
  whole: { open: string; close: string };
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
    text: "Starten Sie den Film oder gehen Sie selbst von Raum zu Raum. Öffnen Sie die Schrankwände und merken Sie sich, was Ihnen gefällt.",
    hint: "Auf einen Punkt klicken, um weiterzugehen.",
    hintTouch: "Zur Seite wischen, um sich umzusehen. Auf einen Punkt tippen, um weiterzugehen.",
    views: { entrance: "Eingang", coats: "Garderobe", island: "An der Insel", passage: "Durchgang", vanity: "Am Waschtisch", cabinets: "Schrankwand", wc: "WC" },
    doors: { open: "Türen öffnen", close: "Türen schliessen" },
    film: { start: "Film starten", resume: "Als Film weiter", again: "Film nochmals starten", pause: "Anhalten", full: "Vollbild", exitFull: "Vollbild verlassen", label: "Fortschritt im Film" },
    whole: { open: "Ganzes Bild", close: "Schliessen" },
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
    text: "Start the film or walk from room to room yourself. Open the cabinet walls and keep what you like.",
    hint: "Click a point to walk on.",
    hintTouch: "Swipe sideways to look around. Tap a point to walk on.",
    views: { entrance: "Entrance", coats: "Coats", island: "At the island", passage: "Passage", vanity: "At the vanity", cabinets: "Cabinet wall", wc: "WC" },
    doors: { open: "Open the doors", close: "Close the doors" },
    film: { start: "Start the film", resume: "Continue as a film", again: "Play the film again", pause: "Pause", full: "Full screen", exitFull: "Leave full screen", label: "Progress of the film" },
    whole: { open: "Whole picture", close: "Close" },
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
