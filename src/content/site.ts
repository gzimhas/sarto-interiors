import type { ImageAsset, ImageStatus, Localized, Project, Surface } from "./types";

/**
 * Language-independent site facts.
 * Anything not confirmed carries TO_VERIFY. Nothing here is a claim until
 * the placeholder is replaced with a verified value.
 */
export const site = {
  name: "SARTO",
  claim: "The craft of finished spaces.",
  /** Public origin used for canonical URLs, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sarto-interiors.ch",
  /** Legal entity behind SARTO (trading company). Register/UID: TO_VERIFY. */
  legalEntity: "Fernsicht Immobilien AG",
  contact: {
    /** Stated by GH 19.10.2026 as contact@sarto…; domain assumed. TO_VERIFY mailbox exists. */
    email: "contact@sarto-interiors.ch",
    phone: "TO_VERIFY",
    address: {
      street: "Industriestrasse 160/162",
      zip: "8957",
      city: "Spreitenbach",
      canton: "AG",
      country: "Switzerland",
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Industriestrasse+160%2C+8957+Spreitenbach",
  },
  /** Showroom status flag. Do not describe the showroom as open until true. */
  showroomOpen: false,
  /** Design plan: POSTARCH, proposal design, dated 23.12.2026. */
  showroomPlanDate: "23.12.2026",
  showroomArchitect: "POSTARCH",
  social: {} as Record<string, string>,
} as const;

/* ------------------------------------------------------------------ */
/* Image manifest                                                      */
/* ------------------------------------------------------------------ */

type ImgInput = {
  status: ImageStatus;
  src?: string;
  w?: number;
  h?: number;
  surface: Surface;
  gap?: "h" | "v" | "none";
  alt: Localized;
  credit?: Localized;
  brief: string;
};

function img(id: string, i: ImgInput): ImageAsset {
  return { id, status: i.status, src: i.src, width: i.w, height: i.h, surface: i.surface, gap: i.gap ?? "none", alt: i.alt, credit: i.credit, brief: i.brief };
}

/** Concept visuals (moodboards, Oct 2026). Upscaled from the mood tiles; replace with full-resolution renders. */
const concept = (id: string, w: number, h: number, surface: Surface, de: string, en: string, brief = "Concept visual from the SARTO moodboard. Labelled as visual. Replace with full-resolution render or photograph.") =>
  img(id, { status: "CONCEPT_IMAGE", src: `/images/concept/${id}.jpg`, w, h, surface, alt: { de, en }, brief });

/** Showroom visualisations, design status 23.12.2026. Always labelled as visuals. */
const showroom = (id: string, file: string, w: number, h: number, de: string, en: string) =>
  img(id, { status: "CONCEPT_IMAGE", src: `/images/raeume/${file}.jpg`, w, h, surface: "cocoa", alt: { de, en }, brief: "Replace with a photograph once the showroom is built." });

/** Real photographs of executed work (reference projects). */
const real = (id: string, w: number, h: number, surface: Surface, de: string, en: string) =>
  img(id, { status: "REAL", src: `/images/projects/${id}.jpg`, w, h, surface, alt: { de, en }, brief: "Reference photograph. Scope and year to be confirmed by Limani (MISSING_ASSETS.md)." });

/** Real photographs served from the group CMS (cms.smzh.ch). SARTO/Limani work, no credit. */
const remote = (id: string, file: string, w: number, h: number, surface: Surface, de: string, en: string) =>
  img(id, { status: "REAL", src: `https://cms.smzh.ch/uploads/${file}.jpg`, w, h, surface, alt: { de, en }, brief: "Reference photograph from the group CMS. Copy to /public before launch." });


export const images: Record<string, ImageAsset> = Object.fromEntries(
  [
    /* Hero and atmosphere */
    concept("hero-kitchen", 1774, 887, "walnut-dark", "Küche aus dunklem Nussbaum mit Natursteininsel, Blick auf See und Berge", "Dark walnut kitchen with a natural stone island, view across lake and mountains", "Hero render (GH, 19.10.2026). Labelled as visual until the first finished SARTO space is photographed."),
    concept("kitchen-light", 1500, 778, "walnut", "Küche mit Steininsel und Nussbaumfronten im Tageslicht", "Kitchen with stone island and walnut fronts in daylight"),
    concept("wardrobe", 1400, 1155, "cocoa", "Begehbare Ankleide aus Nussbaum mit beleuchteten Fächern und Insel", "Walk-in walnut dressing room with lit compartments and island"),
    concept("wardrobe-alt", 1300, 866, "cocoa", "Ankleide mit offenen Regalen und Mittelinsel", "Dressing room with open shelving and central island"),
    concept("bath", 1400, 1161, "stone", "Waschtisch aus Naturstein mit Nussbaumunterbau", "Natural stone vanity with walnut base"),
    concept("door", 1100, 1107, "walnut", "Flächenbündige Nussbaumtüre mit Griffleiste", "Flush walnut door with handle rail"),
    concept("corridor", 1100, 1295, "walnut-dark", "Korridor mit Wandverkleidung aus Nussbaum", "Corridor with walnut wall panelling"),
    concept("corner", 1000, 1333, "stone", "Kante: Naturstein trifft Nussbaumfront", "Edge: natural stone meets walnut front"),
    concept("drawer", 1100, 1370, "walnut", "Auszug mit Steinabdeckung, Detail", "Drawer with stone top, detail"),
    concept("handle", 1100, 814, "walnut-dark", "Griffprofil in Bronze auf Nussbaum", "Bronze handle profile on walnut"),
    concept("hands", 1000, 1392, "oak", "Hände beim Hobeln von Nussbaum", "Hands planing walnut"),
    concept("plane", 1100, 711, "oak", "Handhobel und Späne auf der Werkbank", "Hand plane and shavings on the bench"),
    concept("samples", 1200, 751, "stone-light", "Materialmuster auf Plänen: Nussbaum, Stein, Bronze", "Material samples on drawings: walnut, stone, bronze"),
    concept("samples-dark", 1000, 992, "stone", "Muster: Naturstein, Nussbaum, Textil, Bronze", "Samples: natural stone, walnut, textile, bronze"),
    concept("dining-wine", 1400, 1019, "walnut-dark", "Esszimmer mit Weinvitrine aus Nussbaum und Glas", "Dining room with walnut and glass wine display"),
    concept("wine", 1000, 1110, "walnut-dark", "Weinkeller mit beleuchteten Regalen", "Wine cellar with lit shelving"),
    concept("living", 1400, 1109, "stone", "Wohnraum mit Kamin aus Naturstein und Nussbaumwand", "Living room with natural stone fireplace and walnut wall"),
    concept("olive", 1400, 1050, "stone-light", "Innenhof mit Olivenbaum vor dem Showroom", "Courtyard with olive tree in front of the showroom"),
    concept("bedroom", 1300, 1026, "cocoa", "Schlafzimmer mit Nussbaum-Schrankwand", "Bedroom with walnut wardrobe wall"),
    concept("shower", 1000, 1181, "stone", "Dusche in Naturstein mit Glaswand", "Natural stone shower with glass wall"),
    concept("bedroom-wide", 1200, 717, "cocoa", "Schlafzimmer mit Einbauten und Seesicht", "Bedroom with fitted joinery and lake view"),
    concept("stone-island", 1200, 811, "stone", "Kücheninsel aus Naturstein, Blick auf den See", "Natural stone kitchen island, lake view"),

    /* Planned showroom, Spreitenbach */
    showroom("sr-uebersicht", "uebersicht", 1711, 919, "Schrägansicht des Showrooms mit der Raumfolge vom Eingang bis zur Terrasse.", "Angled view of the showroom with the sequence of rooms from entrance to terrace."),
    showroom("sr-eingang", "eingang", 1678, 937, "Vom Eingang führt der Blick zwischen Weinkeller und Sitznische hindurch zum Mustertisch.", "From the entrance the view leads between wine cellar and seating niche to the sample table."),
    showroom("sr-garderobe", "garderobe", 1122, 1402, "Helle Schrankfront mit schwarzem Griff und gepolsterter Sitznische neben der Tür.", "Light cabinet front with black handle and upholstered seating niche beside the door."),
    showroom("sr-weinkeller", "weinkeller", 1448, 1086, "Hinter einer Glaswand leuchten die Regale des Weinkellers über einer gepolsterten Bank.", "Behind a glass wall the wine cellar shelves glow above a bench."),
    showroom("sr-materialbibliothek", "materialbibliothek", 1500, 1049, "Grosser Mustertisch mit Sitzplätzen vor raumhohen Vorhängen.", "Large sample table with seating in front of full-height curtains."),
    showroom("sr-kueche-dunkel", "kueche-dunkel", 1672, 941, "Dunkle Küchenzeile mit heller Abdeckung und verglastem Regal in der Insel.", "Dark kitchen run with light worktop and glazed shelf in the island."),
    showroom("sr-kueche-ansicht", "kueche-ansicht", 1526, 1031, "Seitlicher Blick auf die Insel mit Kochfeld und die dahinterliegende Arbeitsnische.", "Side view of the island with hob and the working niche behind it."),
    showroom("sr-beratung-geschlossen", "beratung-geschlossen", 1574, 999, "Geschlossene Holzfront hinter dem Besprechungstisch.", "Closed timber front behind the meeting table."),
    showroom("sr-beratung-offen", "beratung-offen", 1575, 999, "Die Holzfront ist zur Seite geschoben und gibt den Bildschirm frei.", "The timber front is pushed aside and reveals the screen."),
    showroom("sr-ankleide", "ankleide", 1536, 1024, "Beleuchtete Kleiderschränke hinter Glas und eine freistehende Schubladeninsel.", "Lit wardrobes behind glass and a freestanding drawer island."),
    showroom("sr-buero-geschlossen", "buero-geschlossen", 1670, 942, "Geschlossene Schrankwand hinter dem runden Tisch, rechts ein offenes Musterregal.", "Closed cabinet wall behind the round table, open sample shelf on the right."),
    showroom("sr-buero-offen", "buero-offen", 1670, 942, "Die Schranktüren sind seitlich eingeschoben. Die Kaffeenische ist frei.", "The cabinet doors are pushed into the sides. The coffee niche is open."),
    showroom("sr-schlafzimmer", "schlafzimmer", 1678, 937, "Schlafzimmer mit Einbauten zu beiden Seiten des Bettes und Schminkplatz rechts.", "Bedroom with fitted furniture on both sides of the bed and a dressing table on the right."),
    showroom("sr-kueche-hell", "kueche-hell", 1536, 1024, "Helle Küche mit Insel, schwarzen Griffleisten und Hochschränken an der Rückwand.", "Light kitchen with island, black handle profiles and tall units along the back wall."),
    showroom("sr-reduit", "reduit", 1024, 1536, "Blick ins Reduit mit Waschturm, Hochschrank und freier Arbeitsfläche links.", "View into the utility room with laundry tower, tall cupboard and free worktop on the left."),
    showroom("sr-dusche", "dusche", 1670, 942, "Dusche mit farbiger Plattenwand und seitlich angeordnetem Waschtisch.", "Shower with coloured tiled wall and vanity to the side."),
    showroom("sr-bad-moebel", "bad-moebel-detail", 2000, 1126, "Doppelwaschtisch mit heller Abdeckung, zwei Armaturen und Schubladen in Nussbaumdekor.", "Double vanity with light top, two taps and drawers in walnut decor."),
    showroom("sr-bad-raum", "bad-raum", 1670, 942, "Links der Doppelwaschtisch, rechts die Badewanne. Dazwischen liegen das Bodenmosaik und die Wandnische.", "Double vanity on the left, bathtub on the right. Between them the floor mosaic and the wall niche."),
    showroom("sr-waschtisch", "waschtisch", 932, 1688, "Waschtisch von vorne: Doppelbecken in hellem Stein, Fronten in Nussbaumdekor, darüber ein breiter Spiegelschrank.", "Vanity from the front: double basin in light stone, fronts in walnut decor, wide mirror cabinet above."),
    showroom("sr-schrankwand", "schrankwand", 1670, 942, "Dunkle Schrankwand über die ganze Raumbreite, davor links die helle Kücheninsel und rechts das Bett.", "Dark cabinet wall across the full width of the room, light kitchen island on the left and bed on the right."),
    showroom("sr-wc", "wc", 1448, 1086, "Waschtisch zwischen zwei Glastüren: links die Dusche, rechts das WC.", "Vanity between two glass doors: shower on the left, WC on the right."),
    /* Widescreen frames of the tour: identical to the first and last frames of the clips */
    showroom("tour-entrance", "rundgang/entrance", 1920, 1080, "Vom Eingang führt der Blick zwischen Weinkeller und Sitznische hindurch zum Mustertisch.", "From the entrance the view leads between wine cellar and seating niche to the sample table."),
    showroom("tour-library", "rundgang/library", 1920, 1080, "Grosser Mustertisch mit Sitzplätzen vor raumhohen Vorhängen.", "Large sample table with seating in front of full-height curtains."),
    showroom("tour-kitchen-2", "rundgang/kitchen-2", 1920, 1080, "Dunkle Küchenzeile mit heller Abdeckung und verglastem Regal in der Insel.", "Dark kitchen run with light worktop and glazed shelf in the island."),
    showroom("tour-consultation", "rundgang/consultation", 1920, 1080, "Geschlossene Holzfront hinter dem Besprechungstisch.", "Closed timber front behind the meeting table."),
    showroom("tour-consultation-open", "rundgang/consultation-open", 1920, 1080, "Die Holzfront ist zur Seite geschoben und gibt den Bildschirm frei.", "The timber front is pushed aside and reveals the screen."),
    showroom("tour-office", "rundgang/office", 1920, 1080, "Geschlossene Schrankwand hinter dem runden Tisch, rechts ein offenes Musterregal.", "Closed cabinet wall behind the round table, open sample shelf on the right."),
    showroom("tour-office-open", "rundgang/office-open", 1920, 1080, "Die Schranktüren sind seitlich eingeschoben. Die Kaffeenische ist frei.", "The cabinet doors are pushed into the sides. The coffee niche is open."),
    showroom("tour-wardrobe", "rundgang/wardrobe", 1920, 1080, "Beleuchtete Kleiderschränke hinter Glas und eine freistehende Schubladeninsel.", "Lit wardrobes behind glass and a freestanding drawer island."),
    showroom("tour-bedroom", "rundgang/bedroom", 1920, 1080, "Schlafzimmer mit Einbauten zu beiden Seiten des Bettes und Schminkplatz rechts.", "Bedroom with fitted furniture on both sides of the bed and a dressing table on the right."),
    showroom("tour-kitchen-1", "rundgang/kitchen-1", 1920, 1080, "Helle Küche mit Insel, schwarzen Griffleisten und Hochschränken an der Rückwand.", "Light kitchen with island, black handle profiles and tall units along the back wall."),
    showroom("tour-bath", "rundgang/bath", 1920, 1080, "Links der Doppelwaschtisch, rechts die Badewanne. Dazwischen liegen das Bodenmosaik und die Wandnische.", "Double vanity on the left, bathtub on the right. Between them the floor mosaic and the wall niche."),
    showroom("tour-wine", "rundgang/wine", 1920, 1080, "Hinter einer Glaswand leuchten die Regale des Weinkellers über einer gepolsterten Bank.", "Behind a glass wall the wine cellar shelves glow above a bench."),
    showroom("tour-cabinets", "rundgang/cabinets", 1920, 1080, "Dunkle Schrankwand über die ganze Raumbreite, davor links die helle Kücheninsel und rechts das Bett.", "Dark cabinet wall across the full width of the room, light kitchen island on the left and bed on the right."),
    showroom("tour-doors", "rundgang/doors", 1080, 1440, "Hohe Doppeltür in dunklem Holz mit Glasfeldern. Dahinter sieht man Musterregal und Ankleide.", "Tall double door in dark timber with glass panels. Behind it the sample shelf and the dressing room."),
    showroom("sr-tueren", "tueren-geschlossen", 1122, 1402, "Hohe Doppeltür in dunklem Holz mit Glasfeldern. Dahinter sieht man Musterregal und Ankleide.", "Tall double door in dark timber with glass panels. Behind it the sample shelf and the dressing room."),
    showroom("tour-doors-open", "rundgang/doors-open", 1080, 1440, "Die Doppeltür steht offen. Der Blick geht links zum Musterregal und rechts zur beleuchteten Ankleide.", "The double door stands open. The view leads to the sample shelf on the left and the lit dressing room on the right."),
    showroom("sr-tueren-offen", "tueren-offen", 1122, 1402, "Die Doppeltür steht offen. Der Blick geht links zum Musterregal und rechts zur beleuchteten Ankleide.", "The double door stands open. The view leads to the sample shelf on the left and the lit dressing room on the right."),

    /* Reference: family house (efh) */
    real("efh-wardrobe", 1600, 1200, "cocoa", "Einfamilienhaus: Schrankwand in dunkler Eiche mit Glastüren und beleuchteten Fächern", "Family house: dark oak wardrobe wall with glass doors and lit compartments"),
    real("efh-kitchen", 1600, 1200, "cocoa", "Einfamilienhaus: Küche in dunklem Holz mit Steininsel", "Family house: dark wood kitchen with stone island"),
    real("efh-corridor", 1200, 1600, "cocoa", "Einfamilienhaus: Korridor mit durchlaufender Wandverkleidung", "Family house: corridor with continuous wall panelling"),
    real("efh-wall", 1600, 1200, "cocoa", "Einfamilienhaus: Schrankwand, flächenbündig", "Family house: wardrobe wall, flush"),
    real("efh-wardrobe-open", 1200, 1600, "cocoa", "Einfamilienhaus: Ankleide, Glastür geöffnet", "Family house: dressing room, glass door open"),
    real("efh-switch", 1200, 1600, "cocoa", "Einfamilienhaus: Schalter in der Holzverkleidung, Detail", "Family house: switch set into the wood panelling, detail"),
    real("efh-bath", 1600, 1200, "stone", "Einfamilienhaus: Bad in dunklem Marmor mit Waschtisch aus Stein", "Family house: dark marble bathroom with stone vanity"),
    real("efh-tap", 1600, 1200, "stone", "Einfamilienhaus: Armatur in Bronze auf Marmor, Detail", "Family house: bronze tap on marble, detail"),
    real("efh-tub", 1200, 1600, "stone-light", "Einfamilienhaus: freistehende Wanne vor Einbaumöbel", "Family house: freestanding bath in front of fitted joinery"),
    real("efh-bar", 1200, 1600, "cocoa", "Einfamilienhaus: Bar in dunklem Holz", "Family house: bar in dark wood"),

    /* Reference: advisory offices, 13 locations (office) */
    real("office-shelving", 2048, 1536, "oak", "Büro: Sitzungszimmer mit Regalwand aus Eiche, beleuchteten Fächern und Glastüre zur Teeküche", "Office: meeting room with oak shelving wall, lit compartments and glass door to the pantry"),
    real("office-kitchen", 1536, 2048, "oak", "Büro: Teeküche ganz in Eiche mit schwarzer Abdeckung", "Office: pantry entirely in oak with black worktop"),
    real("office-meeting", 2048, 1536, "oak", "Büro: Sitzungszimmer mit Regalwand, Sideboard und Akustikdecke", "Office: meeting room with shelving wall, sideboard and acoustic ceiling"),
    real("office-dark", 1536, 2048, "cocoa", "Büro: Besprechungsraum mit Lamellenwand und Schrankfront in dunkler Esche", "Office: meeting room with slatted wall and cabinet front in dark ash"),
    real("office-open", 2048, 1536, "oak", "Büro: Arbeitsbereich mit Schrankwand, Regal und Akustiklamellen aus Eiche", "Office: workspace with wardrobe wall, shelving and oak acoustic slats"),
    real("office-entrance", 1536, 2048, "oak", "Büro: Garderobe mit gepolsterter Sitznische und Marmorkonsole", "Office: cloakroom with upholstered seating niche and marble console"),
    real("office-hall", 2048, 1536, "stone-light", "Büro: Korridor mit Glastüren, Konsole aus Marmor und Messing, Schrankwand", "Office: corridor with glass doors, marble and brass console, wardrobe wall"),
    real("office-windows", 2048, 1536, "stone-light", "Büro: Sitzungszimmer mit Heizkörperverkleidungen aus Schwarzstahl", "Office: meeting room with blackened-steel radiator covers"),

    real("office-desks", 1080, 608, "oak", "Büro: Arbeitsplätze und Sideboard unter dem Fenster, Eiche mit schwarzer Abdeckung", "Office: workstations and sideboard below the window, oak with black tops"),
    real("office-sideboard", 1080, 608, "cocoa", "Büro: Sitzungszimmer mit Sideboard in dunkler Esche und Nussbaum", "Office: meeting room with sideboard in dark ash and walnut"),
    real("office-historic", 2000, 1500, "stone-light", "Büro: Sitzungszimmer in historischen Räumen mit Täfer und Parkett", "Office: meeting room in historic rooms with panelling and parquet"),
    real("altstadt-island", 1200, 1600, "ivory", "Altstadthaus: Kücheninsel vor freigelegtem Fachwerk", "Listed old-town house: kitchen island in front of exposed timber framing"),

    /* Reference: development (ueberbauung58). Number of apartments and kitchens to be confirmed from the order documents before it is published */
    real("ueberbauung58-divider", 2800, 1867, "ivory", "Überbauung: Raumteiler mit Regal, Schrankwand und Esstisch im Studio", "Development: room divider with shelving, wardrobe wall and dining table in the studio"),
    real("ueberbauung58-kitchen-view", 2576, 1717, "ivory", "Überbauung: Küchenzeile mit Geräteturm vor der Terrasse", "Development: kitchen run with appliance tower in front of the terrace"),
    real("ueberbauung58-kitchen", 2576, 1717, "ivory", "Überbauung: Küche mit Steinrückwand und Lichtband", "Development: kitchen with stone splashback and light strip"),
    real("ueberbauung58-shelf", 2576, 1717, "ivory", "Überbauung: Regal als Raumteiler, Blick in die Küche", "Development: shelving as room divider, view into the kitchen"),
    real("ueberbauung58-studio", 2576, 1717, "ivory", "Überbauung: Studio mit Schrankwand und Bettnische", "Development: studio with wardrobe wall and bed niche"),
    real("ueberbauung58-living", 2576, 1717, "ivory", "Überbauung: Küche, Sofa und Medienmöbel im Studio", "Development: kitchen, sofa and media unit in the studio"),
    real("ueberbauung58-wardrobe", 2576, 1717, "ivory", "Überbauung: Einbauschrank mit Glastüren im Schlafzimmer", "Development: fitted wardrobe with glass doors in the bedroom"),
    real("ueberbauung58-kitchen-l", 2576, 1717, "ivory", "Überbauung: Küche über Eck mit Geräteturm und Garderobe", "Development: corner kitchen with appliance tower and entrance wardrobe"),
    real("ueberbauung58-bath", 2576, 1717, "stone-light", "Überbauung: Waschtischmöbel mit Spiegelschrank", "Development: vanity unit with mirror cabinet"),
    real("ueberbauung58-shower", 2576, 1717, "stone-light", "Überbauung: Bad mit Dusche und Waschtisch", "Development: bathroom with shower and vanity"),
    real("ueberbauung58-tap", 2576, 1717, "stone-light", "Überbauung: Spüle und Armatur, Detail", "Development: sink and tap, detail"),

    /* Reference: former hotel, 16 furnished apartments (hotel). Remote, smzh CMS. */
    remote("hotel-living", "bremgarten_sonne_6_b34c479e1c", 1200, 800, "oak", "Ehemaliges Hotel: Schlaf- und Wohnbereich einer möblierten Wohnung", "Former hotel: sleeping and living area of a furnished apartment"),
    remote("hotel-kitchen", "bremgarten_sonne_4_c49ebaa1b5", 1200, 800, "oak", "Ehemaliges Hotel: möblierte Wohnung mit Wohnküche", "Former hotel: furnished apartment with living kitchen"),
    remote("hotel-truss", "bremgarten_sonne_8_d8d04f572a", 1200, 800, "oak", "Ehemaliges Hotel: historischer Dachstuhl im Wohnraum", "Former hotel: historic roof truss in the living room"),
    remote("hotel-beams", "bremgarten_sonne_5_8982b419f8", 1200, 800, "oak", "Ehemaliges Hotel: Wohnraum mit freigelegtem Gebälk", "Former hotel: living room with exposed beams"),
    remote("hotel-bath", "bremgarten_sonne_7_03920a54eb", 1200, 1800, "stone-light", "Ehemaliges Hotel: neues Bad mit bodenebener Dusche", "Former hotel: new bathroom with level-access shower"),
    remote("hotel-stair", "bremgarten_sonne_9_b65b0ddd3a", 1200, 800, "oak", "Ehemaliges Hotel: Erschliessung im Bestand", "Former hotel: circulation within the existing structure"),

    /* Reference: old-town house, 5 apartments (altstadt). Remote, smzh CMS. */
    remote("altstadt-kitchen", "bremgarten_drei_koenige_3_6171f430db", 1200, 800, "ivory", "Altstadthaus: neue Wohnküche mit Steinabdeckung", "Old-town house: new living kitchen with stone worktop"),
    remote("altstadt-living", "bremgarten_drei_koenige_4_e7c942f083", 1200, 800, "oak", "Altstadthaus: Wohnraum mit Fischgrätparkett und Einbauten", "Old-town house: living room with herringbone parquet and built-ins"),
    remote("altstadt-bedroom", "bremgarten_drei_koenige_5_06c24ae543", 1200, 800, "ivory", "Altstadthaus: Schlafzimmer mit Einbauschränken", "Old-town house: bedroom with fitted wardrobes"),
    remote("altstadt-attic", "bremgarten_drei_koenige_6_e0634d1973", 1200, 800, "oak", "Altstadthaus: Küche unter dem freigelegten Dachstuhl", "Old-town house: kitchen under the exposed roof truss"),
    remote("altstadt-bath", "bremgarten_drei_koenige_7_df9233467c", 1200, 1800, "stone-light", "Altstadthaus: neues Bad mit bodenebener Dusche", "Old-town house: new bathroom with level-access shower"),
    remote("altstadt-stair", "bremgarten_drei_koenige_8_f9c41de577", 1200, 800, "oak", "Altstadthaus: freitragende Treppe zwischen erhaltenem Gebälk", "Old-town house: freestanding stair between preserved beams"),

    /* Reference: apartment building, 9 units (mfh9) */
    real("mfh9-07", 1600, 1067, "ivory", "Mehrfamilienhaus: Küche mit Insel, grifflose Fronten und Steinabdeckung", "Apartment building: kitchen with island, handleless fronts and stone worktop"),
    real("mfh9-08", 1600, 1067, "ivory", "Mehrfamilienhaus: Geräteturm mit integrierten Backöfen", "Apartment building: appliance tower with integrated ovens"),
    real("mfh9-09", 1600, 1067, "stone-light", "Mehrfamilienhaus: Spüle und Armatur, Detail", "Apartment building: sink and tap, detail"),
    real("mfh9-13", 1600, 1067, "ivory", "Mehrfamilienhaus: Einbauschrank mit Glasfront im Zimmer", "Apartment building: fitted wardrobe with glass front"),
    real("mfh9-20", 1600, 1067, "stone-light", "Mehrfamilienhaus: Bad mit freistehender Wanne", "Apartment building: bathroom with freestanding bath"),
    real("mfh9-18", 1600, 1067, "stone-light", "Mehrfamilienhaus: Waschtischmöbel und Wanne", "Apartment building: vanity unit and bath"),
    real("mfh9-10", 1600, 1067, "ivory", "Mehrfamilienhaus: Küche im Dachgeschoss der Maisonette", "Apartment building: kitchen on the upper floor of the maisonette"),
    real("mfh9-17", 1600, 1067, "ivory", "Mehrfamilienhaus: Schränke unter der Dachschräge", "Apartment building: wardrobes under the sloping roof"),
    real("mfh9-05", 1264, 848, "ivory", "Mehrfamilienhaus: Wohnraum mit offener Küche", "Apartment building: living room with open kitchen"),

    /* Reference: lakeside development, 30 apartments (ueberbauung) */
    real("ueberbauung-06", 1600, 1066, "ivory", "Überbauung: Kochinsel mit Steinabdeckung und Blick zum See", "Development: island with stone worktop and lake view"),
    real("ueberbauung-07", 1066, 1600, "ivory", "Überbauung: Küchenzeile mit Backofen", "Development: kitchen run with oven"),
    real("ueberbauung-04", 1600, 1066, "ivory", "Überbauung: offener Wohnraum mit Küche", "Development: open-plan living with kitchen"),
    real("ueberbauung-09", 1600, 1066, "ivory", "Überbauung: Einbauschrank in Zimmer", "Development: fitted wardrobe in bedroom"),
    real("ueberbauung-10", 1600, 1066, "ivory", "Überbauung: Einbauschrank mit Glasfront", "Development: fitted wardrobe with glass front"),
    real("ueberbauung-15", 1066, 1600, "stone-light", "Überbauung: Waschtischmöbel mit Spiegelschrank", "Development: vanity unit with mirror cabinet"),
    real("ueberbauung-12", 1600, 1066, "stone-light", "Überbauung: Bad mit Wanne", "Development: bathroom with bath"),
    real("ueberbauung-16", 1600, 1066, "stone-light", "Überbauung: Balkon mit Seesicht", "Development: balcony with lake view"),

    /* Reference: apartment building (mfh) */
    real("mfh-09", 1600, 1066, "ivory", "Mehrfamilienhaus: Küchenzeile mit Hochschränken", "Apartment building: kitchen run with tall units"),
    real("mfh-07", 1600, 1066, "ivory", "Mehrfamilienhaus: Wohnraum mit Küche", "Apartment building: living room with kitchen"),
    real("mfh-13", 1600, 1066, "ivory", "Mehrfamilienhaus: Einbauschrank mit Glasfront am Fenster", "Apartment building: fitted wardrobe with glass front by the window"),
    real("mfh-14", 1600, 1066, "ivory", "Mehrfamilienhaus: Schminktisch und Schrank", "Apartment building: dressing table and wardrobe"),
    real("mfh-15", 1600, 1066, "ivory", "Mehrfamilienhaus: Einbauschrank", "Apartment building: fitted wardrobe"),
    real("mfh-17", 1600, 1066, "stone-light", "Mehrfamilienhaus: Doppelwaschtisch und Dusche", "Apartment building: double vanity and shower"),
    real("mfh-16", 1600, 1066, "stone-light", "Mehrfamilienhaus: Bad mit Wanne und Waschtisch", "Apartment building: bathroom with bath and vanity"),
    real("mfh-12", 1600, 1066, "ivory", "Mehrfamilienhaus: Treppe in der Wohnung", "Apartment building: staircase within the apartment"),

    /* Reference: villa */
    real("villa-kitchen", 1600, 1239, "stone-light", "Villa: Küche in Schwarz mit heller Steininsel", "Villa: black kitchen with light stone island"),
    real("villa-wine", 1600, 1095, "walnut-dark", "Villa: Weinkeller mit Flaschenwand aus Schwarzstahl", "Villa: wine cellar with blackened-steel bottle wall"),
    real("villa-glass", 1600, 1204, "walnut", "Villa: Ankleide mit Glastüren und beleuchteten Fächern", "Villa: dressing room with glass doors and lit compartments"),
    real("villa-hall", 1204, 1600, "stone-light", "Villa: Korridor mit raumhohen Türen in dunklem Holz", "Villa: corridor with full-height doors in dark wood"),
    real("villa-vanity", 1600, 1209, "stone-light", "Villa: Doppelwaschtisch mit Spiegelwand", "Villa: double vanity with mirror wall"),
    real("villa-shelves", 1600, 1570, "stone-light", "Villa: beleuchtetes Regal im Eingang", "Villa: lit shelving in the entrance"),
    real("villa-living", 1600, 973, "ivory", "Villa: Wohnraum mit Bibliothekswand", "Villa: living room with library wall"),
    real("villa-gallery", 1600, 1067, "ivory", "Villa: Galerie im Korridor mit flächenbündigen Türen", "Villa: gallery corridor with flush doors"),
    real("villa-entrance", 1600, 1207, "stone-light", "Villa: Eingang mit Spiegel und Garderobe", "Villa: entrance with mirror and wardrobe"),
    real("villa-dusk", 1600, 1231, "stone", "Villa: die Villa am Abend", "Villa: the villa at dusk"),

    /* Reference: chalet apartment */
    real("chalet-kitchen", 1280, 999, "ivory", "Chalet: Küche mit Steinabdeckung und Weinkühlschrank", "Chalet: kitchen with stone worktop and wine fridge"),
    real("chalet-wardrobe", 1280, 891, "ivory", "Chalet: begehbare Ankleide mit beleuchteten Fächern", "Chalet: walk-in dressing room with lit compartments"),
    real("chalet-door", 1280, 876, "ivory", "Chalet: Eingang mit Türrahmen aus Altholz", "Chalet: entrance with reclaimed-wood door frame"),
    real("chalet-bedroom", 1280, 853, "ivory", "Chalet: Schlafzimmer mit Schrankwand und Bettnischen", "Chalet: bedroom with wardrobe wall and bed niches"),
    real("chalet-bath", 1280, 964, "stone-light", "Chalet: Bad mit freistehender Wanne unter dem Dach", "Chalet: bathroom with freestanding bath under the roof"),
    real("chalet-vanity", 853, 1280, "stone-light", "Chalet: Waschtischmöbel und Dusche", "Chalet: vanity unit and shower"),
    real("chalet-living", 1280, 853, "ivory", "Chalet: Wohnraum mit Kamin und Esstisch", "Chalet: living room with fireplace and dining table"),
    real("chalet-balcony", 1280, 853, "ivory", "Chalet: Sitznische am Fenster mit Blick auf die Berge", "Chalet: window seat with mountain view"),
    real("chalet-house", 1280, 964, "stone", "Chalet: das Haus im Winter", "Chalet: the house in winter"),

    /* Still required */
    img("workshop-wide", { status: "REAL_IMAGE_REQUIRED", surface: "stone-light", alt: { de: "Werkstatt von Limani", en: "The Limani workshop" }, brief: "Craft / Our Story. Wide view of the real workshop, people at work, natural light. Landscape, min. 2800px." }),
    img("team", { status: "REAL_IMAGE_REQUIRED", surface: "ivory", alt: { de: "Das Team hinter SARTO und Limani", en: "The team behind SARTO and Limani" }, brief: "Our Story. Authentic team portrait in the workshop. Landscape 3:2." }),
  ].map((a) => [a.id, a]),
);

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/**
 * Reference projects. Photographs delivered 19.10.2026 (Liegenschaftsfotos).
 * Scope, year and client attribution: TO_VERIFY by Limani (see MISSING_ASSETS.md).
 * Never invent a client name.
 */
export const projects: Project[] = [
  {
    id: "bellikon",
    slug: { de: "villa-aargau", en: "villa-aargau" },
    verification: "verified",
    title: { de: "Villa im Aargau", en: "Villa in Aargau" },
    category: "interiors",
    type: { de: "Einzelobjekt", en: "Private residence" },
    location: { de: "Aargau", en: "Aargau" },
    image: "villa-kitchen",
    gallery: ["villa-kitchen", "villa-wine", "villa-glass", "villa-hall", "villa-vanity", "villa-shelves", "villa-living", "villa-gallery", "villa-entrance", "villa-dusk"],
    teaser: { de: "Küche, Weinkeller, Ankleide mit Glastüren, raumhohe Türen und Bibliothekswand in einer Villa.", en: "Kitchen, wine cellar, glass-door dressing room, full-height doors and library wall in a private villa." },
    intro: {
      de: [
        "Eine Villa im Aargau, durchgehend ausgebaut: schwarze Küche mit heller Steininsel, Weinkeller mit Flaschenwand aus Schwarzstahl, Ankleide hinter Glastüren mit beleuchteten Fächern.",
        "Raumhohe Türen in dunklem Holz laufen mit den Wandflächen in einer Flucht. Im Wohnraum eine Bibliothekswand, im Bad ein Doppelwaschtisch vor der Spiegelwand, im Eingang Garderobe und beleuchtetes Regal.",
      ],
      en: [
        "A private villa in Aargau, fitted out throughout: a black kitchen with a light stone island, a wine cellar with a blackened-steel bottle wall, a dressing room behind glass doors with lit compartments.",
        "Full-height doors in dark wood run flush with the wall surfaces. A library wall in the living room, a double vanity in front of the mirror wall, a wardrobe and lit shelving in the entrance.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Küche, Weinkeller, Ankleide, Türen, Einbauten, Badmöbel" },
        { label: "Objekt", value: "Villa" },
        { label: "Bauherrschaft", value: "Privat" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Kitchen, wine cellar, dressing room, doors, built-ins, bathroom furniture" },
        { label: "Building", value: "Private villa" },
        { label: "Client", value: "Private" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "arosa",
    slug: { de: "chalet-berge", en: "chalet-mountains" },
    verification: "verified",
    title: { de: "Chalet in den Bergen", en: "Chalet in the mountains" },
    category: "wardrobes",
    type: { de: "Dachwohnung", en: "Attic apartment" },
    location: { de: "Graubünden", en: "Grisons" },
    image: "chalet-wardrobe",
    gallery: ["chalet-wardrobe", "chalet-kitchen", "chalet-door", "chalet-bedroom", "chalet-bath", "chalet-vanity", "chalet-living", "chalet-balcony", "chalet-house"],
    teaser: { de: "Begehbare Ankleide, Küche, Schrankwände und Badmöbel in einer Dachwohnung mit Altholz.", en: "Walk-in dressing room, kitchen, wardrobe walls and bathroom furniture in an attic apartment with reclaimed wood." },
    intro: {
      de: [
        "Unter dem Dach eines Chalets in den Bündner Bergen wurden Ankleide, Küche, Schlafzimmer und Bäder auf Mass ausgebaut. Altholz am Eingang, helles Holz an den Einbauten, Stein in Küche und Bad.",
        "Die begehbare Ankleide arbeitet mit beleuchteten Fächern und offener Kleiderstange. Im Schlafzimmer fasst eine Schrankwand die Betten; unter der Schräge sitzt die freistehende Wanne.",
      ],
      en: [
        "Under the roof of a chalet in the Grisons mountains, dressing room, kitchen, bedrooms and bathrooms were fitted out to measure. Reclaimed wood at the entrance, light wood on the built-ins, stone in kitchen and bath.",
        "The walk-in dressing room works with lit compartments and an open rail. In the bedroom a wardrobe wall frames the beds; the freestanding bath sits under the slope.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Ankleide, Küche, Schrankwände, Türen, Badmöbel" },
        { label: "Objekt", value: "Chalet-Wohnung" },
        { label: "Bauherrschaft", value: "Privat" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Dressing room, kitchen, wardrobe walls, doors, bathroom furniture" },
        { label: "Building", value: "Chalet apartment" },
        { label: "Client", value: "Private" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "oberrohrdorf",
    slug: { de: "einfamilienhaus-aargau", en: "family-house-aargau" },
    verification: "verified",
    title: { de: "Einfamilienhaus im Aargau", en: "Family house in Aargau" },
    category: "interiors",
    type: { de: "Einzelobjekt", en: "Private residence" },
    location: { de: "Aargau", en: "Aargau" },
    image: "efh-wardrobe",
    gallery: ["efh-wardrobe", "efh-kitchen", "efh-corridor", "efh-wall", "efh-wardrobe-open", "efh-switch", "efh-bath", "efh-tap", "efh-tub", "efh-bar"],
    teaser: { de: "Dunkle Eiche, Stein und Bronze: Küche, Ankleide, Wandverkleidungen und Badmöbel aus einer Hand.", en: "Dark oak, stone and bronze: kitchen, dressing room, wall panelling and bathroom furniture from one hand." },
    intro: {
      de: [
        "In diesem Einfamilienhaus zieht sich eine Materialwahl durch das ganze Haus: dunkle Eiche an Küche, Schrankwänden und Korridoren, Stein als Insel und Waschtisch, Bronze an Armaturen und Griffen.",
        "Die Ankleide arbeitet mit Glastüren und beleuchteten Fächern. Schalter und Technik sitzen in der Verkleidung. Im Bad trifft dunkler Marmor auf einen Waschtisch aus hellem Stein.",
      ],
      en: [
        "In this family house one material palette runs through the whole house: dark oak on kitchen, wardrobe walls and corridors, stone for island and vanity, bronze on taps and handles.",
        "The dressing room works with glass doors and lit compartments. Switches and services sit within the panelling. In the bathroom dark marble meets a vanity in light stone.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Küche, Ankleide, Schrankwände, Wandverkleidungen, Badmöbel, Bar" },
        { label: "Objekt", value: "Einfamilienhaus" },
        { label: "Bauherrschaft", value: "Privat" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Kitchen, dressing room, wardrobe walls, wall panelling, bathroom furniture, bar" },
        { label: "Building", value: "Private house" },
        { label: "Client", value: "Private" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "ueberbauung58",
    slug: { de: "wohnueberbauung-serie", en: "residential-development-series" },
    verification: "verified",
    title: { de: "Wohnüberbauung mit mehreren Wohnungstypen", en: "Development with several apartment types" },
    category: "kitchens",
    type: { de: "Wohnbau, zwei Häuser", en: "Residential, two buildings" },
    location: { de: "Limmattal", en: "Limmat Valley" },
    image: "ueberbauung58-divider",
    gallery: ["ueberbauung58-divider", "ueberbauung58-kitchen-view", "ueberbauung58-kitchen", "ueberbauung58-shelf", "ueberbauung58-studio", "ueberbauung58-living", "ueberbauung58-wardrobe", "ueberbauung58-kitchen-l", "ueberbauung58-bath", "ueberbauung58-shower", "ueberbauung58-tap"],
    teaser: { de: "Küchen, Bäder, Schrankwände und Raumteiler in Serie: ein Ausbaustandard für zwei Mehrfamilienhäuser.", en: "Kitchens, bathrooms, wardrobe walls and room dividers in series: one fit-out standard for two apartment buildings." },
    intro: {
      de: [
        "Zwei Mehrfamilienhäuser, als Anlageobjekt für eine Pensionskasse erstellt. Der Innenausbau folgt einem Standard: grifflose Küchen mit Steinrückwand und Lichtband, Waschtischmöbel mit Spiegelschrank, Einbauschränke mit Glastüren.",
        "In den Studios übernimmt das Möbel die Raumaufteilung: ein Regal als Raumteiler mit Medienmöbel, dahinter die Schrankwand mit Bettnische. Gleiche Details in jeder Wohnung, angepasst an jeden Grundriss.",
      ],
      en: [
        "Two apartment buildings, built as an investment property for a pension fund. The fit-out follows one standard: handleless kitchens with stone splashback and light strip, vanity units with mirror cabinet, fitted wardrobes with glass doors.",
        "In the studios the joinery organises the room: shelving as a room divider with media unit, behind it the wardrobe wall with bed niche. The same details in every apartment, adapted to every floor plan.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Küchen, Badmöbel, Einbauschränke, Raumteiler, Garderoben" },
        { label: "Objekt", value: "Zwei Mehrfamilienhäuser" },
        { label: "Bauherrschaft", value: "Unternehmensgruppe, verkauft an eine Pensionskasse" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Kitchens, bathroom furniture, fitted wardrobes, room dividers, entrance wardrobes" },
        { label: "Building", value: "Two apartment buildings" },
        { label: "Client", value: "Group company, sold to a pension fund" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "office",
    slug: { de: "bueros-gewerbe-15-standorte", en: "offices-commercial-15-locations" },
    verification: "verified",
    title: { de: "Büros und Gewerbe, über 15 Standorte", en: "Offices and commercial, 15+ locations" },
    category: "workplace",
    type: { de: "Büro, Serie", en: "Workplace, series" },
    location: { de: "Schweiz", en: "Switzerland" },
    image: "office-shelving",
    gallery: ["office-shelving", "office-kitchen", "office-meeting", "office-desks", "office-dark", "office-open", "office-historic", "office-sideboard"],
    teaser: { de: "Regalwände, Sitzungszimmer, Teeküchen und Empfang: ein Ausbausystem für über 15 Büro- und Gewerbeflächen in der Schweiz.", en: "Shelving walls, meeting rooms, pantries and reception desks: one fit-out system for more than 15 office and commercial spaces in Switzerland." },
    intro: {
      de: [
        "Verschiedene Büros und Standorte in der Schweiz, über 15 Büro- und Gewerbeflächen, ausgebaut mit einem gemeinsamen System: Regalwände aus Eiche mit beleuchteten Fächern, Schrankwände mit Lüftungsgittern für die Technik, Teeküchen, Sitzungszimmer, Empfangstheken.",
        "Dasselbe Detail in Zürich wie in Chur, angepasst an jeden Grundriss und jedes Gebäude. Standard, wo er Zeit und Kosten spart; Mass, wo der Raum es verlangt.",
      ],
      en: [
        "Various offices and locations across Switzerland, more than 15 office and commercial spaces, fitted out with one shared system: oak shelving walls with lit compartments, wardrobe walls with ventilation grilles for the services, pantries, meeting rooms, reception desks.",
        "The same detail in Zurich as in Chur, adapted to every floor plan and building. Standard where it saves time and cost; bespoke where the room demands it.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Regalwände, Schrankwände, Teeküchen, Sitzungszimmer, Empfang, Akustiklamellen" },
        { label: "Objekt", value: "Über 15 Büro- und Gewerbeflächen" },
        { label: "Bauherrschaft", value: "Unternehmen" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Shelving walls, wardrobe walls, pantries, meeting rooms, reception, acoustic slats" },
        { label: "Building", value: "More than 15 office and commercial spaces" },
        { label: "Client", value: "Companies" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "hotel",
    slug: { de: "ehemaliges-hotel-16-wohnungen", en: "former-hotel-16-apartments" },
    verification: "verified",
    title: { de: "Ehemaliges Hotel, 16 möblierte Wohnungen", en: "Former hotel, 16 furnished apartments" },
    category: "hospitality",
    type: { de: "Umnutzung, denkmalgeschützt", en: "Conversion, listed building" },
    location: { de: "Aargau", en: "Aargau" },
    image: "hotel-truss",
    gallery: ["hotel-truss", "hotel-living", "hotel-kitchen", "hotel-beams", "hotel-bath", "hotel-stair"],
    teaser: { de: "Möblierte Wohnungen über zwei Restaurants: Küchen, Einbauten und Bäder unter dem historischen Dachstuhl.", en: "Furnished apartments above two restaurants: kitchens, built-ins and bathrooms under the historic roof truss." },
    intro: {
      de: [
        "Ein Altstadthotel wird zu 16 möblierten Mietwohnungen über zwei Restaurants. Das Gebäude steht unter Denkmalschutz; das historische Gebälk bleibt in den Wohnräumen sichtbar.",
        "Der Ausbau arbeitet mit dem Bestand: Wohnküchen und Einbauten unter schrägen Decken, neue Bäder mit bodenebener Dusche, Möblierung als Teil des Konzepts.",
      ],
      en: [
        "An old-town hotel becomes 16 furnished rental apartments above two restaurants. The building is listed; the historic beams stay visible in the living rooms.",
        "The fit-out works with the existing fabric: living kitchens and built-ins under sloping ceilings, new bathrooms with level-access showers, furnishing as part of the concept.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Wohnküchen, Einbauten, Badmöbel, Möblierung" },
        { label: "Objekt", value: "Umnutzung Hotel, 16 Wohnungen, 2 Restaurants" },
        { label: "Bauherrschaft", value: "Unternehmensgruppe" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Living kitchens, built-ins, bathroom furniture, furnishing" },
        { label: "Building", value: "Hotel conversion, 16 apartments, 2 restaurants" },
        { label: "Client", value: "Group company" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "altstadt",
    slug: { de: "altstadthaus-5-wohnungen", en: "old-town-house-5-apartments" },
    verification: "verified",
    title: { de: "Altstadthaus mit 5 Wohnungen", en: "Old-town house with 5 apartments" },
    category: "interiors",
    type: { de: "Sanierung, denkmalgeschützt", en: "Renovation, listed building" },
    location: { de: "Aargau", en: "Aargau" },
    image: "altstadt-kitchen",
    gallery: ["altstadt-kitchen", "altstadt-living", "altstadt-bedroom", "altstadt-attic", "altstadt-bath", "altstadt-stair"],
    teaser: { de: "Wohnküchen mit Steinabdeckung, Einbauschränke und Bäder in einer denkmalgeschützten Altstadtliegenschaft.", en: "Living kitchens with stone worktops, fitted wardrobes and bathrooms in a listed old-town property." },
    intro: {
      de: [
        "Fünf Wohnungen über einem Restaurant in einer denkmalgeschützten Altstadtliegenschaft. Fischgrätparkett, freigelegtes Gebälk und Bruchsteinmauerwerk bleiben; der Ausbau setzt dagegen ruhige, neue Flächen.",
        "Wohnküchen mit Steinabdeckung, Einbauschränke im Schlafzimmer, neue Bäder mit bodenebener Dusche. Unter dem Dach eine Küche zwischen den alten Sparren.",
      ],
      en: [
        "Five apartments above a restaurant in a listed old-town property. Herringbone parquet, exposed beams and rubble-stone walls stay; the fit-out sets calm new surfaces against them.",
        "Living kitchens with stone worktops, fitted wardrobes in the bedroom, new bathrooms with level-access showers. Under the roof a kitchen between the old rafters.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Wohnküchen, Einbauschränke, Einbauten, Badmöbel" },
        { label: "Objekt", value: "Altstadtliegenschaft, 5 Wohnungen, Restaurant" },
        { label: "Bauherrschaft", value: "Unternehmensgruppe" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Living kitchens, fitted wardrobes, built-ins, bathroom furniture" },
        { label: "Building", value: "Old-town property, 5 apartments, restaurant" },
        { label: "Client", value: "Group company" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "obermumpf",
    slug: { de: "mehrfamilienhaus-9-einheiten", en: "apartment-building-9-units" },
    verification: "verified",
    title: { de: "Mehrfamilienhaus mit 9 Einheiten", en: "Apartment building with 9 units" },
    category: "kitchens",
    type: { de: "Wohnbau", en: "Residential" },
    location: { de: "Aargau", en: "Aargau" },
    image: "mfh9-07",
    gallery: ["mfh9-07", "mfh9-08", "mfh9-09", "mfh9-13", "mfh9-20", "mfh9-18", "mfh9-10", "mfh9-17"],
    teaser: { de: "Grifflose Küchen mit Steinabdeckung, Einbauschränke und Badmöbel über zwei Geschosse.", en: "Handleless kitchens with stone worktops, fitted wardrobes and bathroom furniture over two floors." },
    intro: {
      de: [
        "In einem Mehrfamilienhaus mit neun Einheiten wurden Wohnungen und Maisonetten mit durchgehend gleicher Handschrift ausgebaut: Küchen mit Insel und Geräteturm, Einbauschränke mit Glasfronten, Badmöbel mit Waschtisch und Wanne.",
        "Die Küchen sind grifflos ausgeführt, mit Steinabdeckung und integrierten Geräten. Unter den Dachschrägen der Maisonetten wurde der Stauraum nach Mass eingepasst.",
      ],
      en: [
        "In an apartment building with nine units, apartments and maisonettes were fitted out with one consistent signature: kitchens with island and appliance tower, fitted wardrobes with glass fronts, bathroom furniture with vanity and bath.",
        "The kitchens are handleless, with stone worktops and integrated appliances. Under the sloping roofs of the maisonettes, storage was fitted to measure.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Küchen, Einbauschränke, Badmöbel" },
        { label: "Objekt", value: "Wohnüberbauung mit Maisonetten" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Kitchens, fitted wardrobes, bathroom furniture" },
        { label: "Building", value: "Residential development with maisonettes" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "gersau",
    slug: { de: "ueberbauung-30-wohnungen", en: "development-30-apartments" },
    verification: "verified",
    title: { de: "Überbauung mit 30 Wohnungen", en: "Development with 30 apartments" },
    category: "kitchens",
    type: { de: "Wohnbau am See", en: "Lakeside residential" },
    location: { de: "Vierwaldstättersee", en: "Lake Lucerne" },
    image: "ueberbauung-06",
    gallery: ["ueberbauung-06", "ueberbauung-07", "ueberbauung-04", "ueberbauung-09", "ueberbauung-10", "ueberbauung-15", "ueberbauung-12", "ueberbauung-16"],
    teaser: { de: "Kochinsel mit Steinabdeckung, Einbauschränke und Badmöbel in Wohnungen mit Seesicht.", en: "Island kitchen with stone worktop, fitted wardrobes and bathroom furniture in apartments with lake views." },
    intro: {
      de: [
        "Dreissig Wohnungen einer Überbauung am Vierwaldstättersee, alle zum See hin geöffnet. Die Küche steht als Insel im Raum, die Zeile mit Backofen und Hochschränken hält sich im Hintergrund.",
        "Einbauschränke mit Glasfronten und Waschtischmöbel mit Spiegelschrank ergänzen den Ausbau, in einer ruhigen, hellen Materialwahl.",
      ],
      en: [
        "Thirty apartments in a development on Lake Lucerne, all opening towards the lake. The kitchen stands as an island in the room; the run with oven and tall units keeps to the background.",
        "Fitted wardrobes with glass fronts and vanity units with mirror cabinets complete the fit-out, in a calm, light material palette.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Küchen, Einbauschränke, Badmöbel" },
        { label: "Objekt", value: "Wohnungen am See" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Kitchens, fitted wardrobes, bathroom furniture" },
        { label: "Building", value: "Lakeside apartments" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
  {
    id: "grenchen",
    slug: { de: "mehrfamilienhaus-mittelland", en: "apartment-building-mittelland" },
    verification: "verified",
    title: { de: "Mehrfamilienhaus im Mittelland", en: "Apartment building in the Mittelland" },
    category: "wardrobes",
    type: { de: "Wohnbau", en: "Residential" },
    location: { de: "Solothurn", en: "Solothurn" },
    image: "mfh-09",
    gallery: ["mfh-09", "mfh-07", "mfh-13", "mfh-14", "mfh-15", "mfh-17", "mfh-16", "mfh-12"],
    teaser: { de: "Küchenzeilen, Einbauschränke mit Schminktisch und Badmöbel in einem Mehrfamilienhaus.", en: "Kitchen runs, fitted wardrobes with dressing table and bathroom furniture in an apartment building." },
    intro: {
      de: [
        "Die Wohnungen eines Mehrfamilienhauses im Mittelland wurden mit Küchenzeilen, Einbauschränken und Badmöbeln ausgestattet. Wiederkehrende Elemente, pro Wohnung angepasst.",
        "Dazu gehören Einbauschränke mit Glasfront am Fenster, ein integrierter Schminktisch und Doppelwaschtische in den Bädern.",
      ],
      en: [
        "The apartments of a multi-family building in the Mittelland were fitted with kitchen runs, wardrobes and bathroom furniture. Recurring elements, adapted per apartment.",
        "These include wardrobes with glass fronts by the window, an integrated dressing table and double vanities in the bathrooms.",
      ],
    },
    facts: {
      de: [
        { label: "Leistungen", value: "Küchen, Einbauschränke, Badmöbel" },
        { label: "Objekt", value: "Mehrfamilienhaus" },
        { label: "Fertigung", value: "Limani" },
      ],
      en: [
        { label: "Scope", value: "Kitchens, fitted wardrobes, bathroom furniture" },
        { label: "Building", value: "Apartment building" },
        { label: "Manufacturing", value: "Limani" },
      ],
    },
  },
];

export function isPublished(p: Project): boolean {
  return p.verification === "verified" || p.verification === "pending";
}

export function projectFromSlug(locale: "de" | "en", slug: string): Project | null {
  return projects.find((p) => p.slug[locale] === slug) ?? null;
}

/* ------------------------------------------------------------------ */
/* Work: what has been built, grouped by element                        */
/* ------------------------------------------------------------------ */

/** Context label per image prefix: the kind of building, never the place or the client. */
export const workContexts: Record<string, Localized> = {
  villa: { de: "Villa", en: "Villa" },
  chalet: { de: "Chalet", en: "Chalet" },
  efh: { de: "Einfamilienhaus", en: "Family house" },
  ueberbauung58: { de: "Wohnüberbauung mit mehreren Wohnungstypen", en: "Development with several apartment types" },
  ueberbauung: { de: "Wohnüberbauung am See", en: "Lakeside development" },
  mfh9: { de: "Mehrfamilienhaus", en: "Apartment building" },
  mfh: { de: "Mehrfamilienhaus", en: "Apartment building" },
  hotel: { de: "Hotelumnutzung", en: "Hotel conversion" },
  altstadt: { de: "Altstadthaus, denkmalgeschützt", en: "Listed old-town house" },
  office: { de: "Büro", en: "Office" },
};

export function workContext(imageId: string, locale: "de" | "en"): string {
  const key = Object.keys(workContexts)
    .sort((a, b) => b.length - a.length)
    .find((k) => imageId.startsWith(k + "-"));
  return key ? workContexts[key][locale] : "";
}

/** Caption = alt text without the context prefix. */
export function workCaption(imageId: string, locale: "de" | "en"): string {
  const alt = images[imageId]?.alt[locale] ?? "";
  const c = alt.includes(": ") ? alt.slice(alt.indexOf(": ") + 2) : alt;
  return c.charAt(0).toUpperCase() + c.slice(1);
}

export type WorkGroup = { id: string; images: string[] };

export const workGroups: WorkGroup[] = [
  { id: "kitchens", images: ["villa-kitchen", "efh-kitchen", "chalet-kitchen", "ueberbauung58-kitchen", "ueberbauung-06", "altstadt-island", "altstadt-kitchen", "ueberbauung58-kitchen-view", "mfh9-07", "altstadt-attic", "hotel-kitchen", "office-kitchen", "ueberbauung58-tap"] },
  { id: "wardrobes", images: ["chalet-wardrobe", "efh-wardrobe", "villa-glass", "efh-wardrobe-open", "chalet-bedroom", "ueberbauung58-wardrobe", "efh-wall", "ueberbauung58-studio", "mfh9-13", "altstadt-bedroom", "ueberbauung-10", "mfh-13"] },
  { id: "bathrooms", images: ["efh-bath", "efh-tap", "villa-vanity", "chalet-bath", "ueberbauung58-bath", "chalet-vanity", "mfh9-20", "ueberbauung58-shower", "hotel-bath", "mfh-17", "altstadt-bath", "efh-tub"] },
  { id: "interiors", images: ["villa-hall", "efh-corridor", "villa-gallery", "chalet-door", "efh-switch", "villa-shelves", "villa-entrance", "villa-living", "altstadt-living", "hotel-truss", "ueberbauung58-divider", "ueberbauung58-shelf"] },
  { id: "wine", images: ["villa-wine", "efh-bar"] },
  { id: "workplace", images: ["office-shelving", "office-kitchen", "office-meeting", "office-entrance", "office-dark", "office-desks", "office-hall", "office-historic", "office-open", "office-sideboard", "office-windows"] },
  { id: "series", images: ["ueberbauung58-divider", "ueberbauung58-living", "ueberbauung58-kitchen-l", "mfh9-08", "ueberbauung-04", "hotel-living", "mfh-09", "mfh9-10", "ueberbauung-09"] },
];

