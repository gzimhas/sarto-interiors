import type { Locale } from "@/lib/i18n";

/**
 * Materials per tour picture, as selected in the showroom planning of
 * 23.12.2026. x and y are percentages of the picture. Decors are called
 * decors, never veneer. Fronts and shelving carry names of our own; makers are
 * named where customers know and ask for them. No article codes here.
 */
export type Material = { part: string; name: string; note: string; x: number; y: number };
type Entry = [x: number, y: number, partDe: string, partEn: string, name: string | [string, string], noteDe: string, noteEn: string];

const herringbone = (x: number, y: number): Entry => [x, y, "Boden", "Floor", ["Dunkle Eiche, Fischgrat", "Dark oak, herringbone"], "Parkett, gebürstet, Stäbe von 19 × 98 cm", "Parquet, brushed, blocks of 19 × 98 cm"];
const chevron = (x: number, y: number): Entry => [x, y, "Boden", "Floor", ["Parkett, Chevron", "Parquet, chevron"], "Die Stäbe treffen sich in einer Spitze", "The blocks meet in a point"];
const planksWide = (x: number, y: number): Entry => [x, y, "Boden", "Floor", ["Kalkeiche", "Limed oak"], "Dielen, 22 cm breit, astfrei", "Planks, 22 cm wide, free of knots"];
const planks = (x: number, y: number): Entry => [x, y, "Boden", "Floor", ["Parkett, Dielen", "Parquet, planks"], "19 cm breit", "19 cm wide"];
const cashmere = (x: number, y: number): Entry => [x, y, "Fronten", "Fronts", "SARTO Cachemire", "Helles, warmes Unidekor", "Light, warm plain decor"];
const jasmine = (x: number, y: number, de = "Arbeitsfläche", en = "Worktop"): Entry => [x, y, de, en, "Silestone Pearl Jasmine", "Mineralischer Werkstoff von Cosentino", "Mineral surface by Cosentino"];
const night = (x: number, y: number): Entry => [x, y, "Schrankwand", "Cabinet wall", "SARTO Notte", "Dunkles Dekor mit fühlbarer Struktur", "Dark decor with a texture you can feel"];
const sandTiles = (x: number, y: number): Entry => [x, y, "Boden", "Floor", ["Keramikplatten, sandgrau", "Ceramic tiles, sand grey"], "Im Format 120 × 278 cm", "Measuring 120 × 278 cm"];
const sabbia = (x: number, y: number): Entry => [x, y, "Waschtisch und Becken", "Vanity top and basin", "Dekton Sabbia", "Matt, Becken aus demselben Material", "Matt, basin made of the same material"];
const grooved = (x: number, y: number): Entry => [x, y, "Fronten", "Fronts", "SARTO Noce rigato", "Holzdekor mit senkrechten Rillen, grifflos", "Wood decor with vertical grooves, handleless"];
const bronzeTap = (x: number, y: number): Entry => [x, y, "Armatur", "Tap", ["Gessi, Bronze", "Gessi, bronze"], "Aus der Wand, gebürstet", "Wall-mounted, brushed"];

const aeris = (x: number, y: number): Entry => [x, y, "Schrankfront", "Cabinet front", "Dekton Aeris", "Matt, nur 4 mm stark", "Matt, only 4 mm thick"];
const niche = (x: number, y: number): Entry => [x, y, "Sitznische", "Seating niche", ["Wollstoff von Kvadrat", "Wool fabric by Kvadrat"], "70% Wolle, 30% Viskose", "70% wool, 30% viscose"];

const consultation: Entry[] = [
  [28, 75, "Kaminsockel", "Fireplace plinth", "Dekton Aeris", "Matt, helle Steinoptik", "Matt, light stone look"],
  [57, 69.5, "Cheminée", "Fireplace", ["Elektrisch", "Electric"], "Braucht keinen Kaminzug", "Needs no chimney"],
  [82, 60, "Schrank", "Cabinet", "Dekton Aeris", "Fronten matt, 4 mm stark", "Matt fronts, 4 mm thick"],
  chevron(30, 93),
];
const office: Entry[] = [
  [17, 34, "Fronten", "Fronts", "SARTO Tortora", "Dekor in warmem Beigegrau", "Decor in a warm grey beige"],
  [12.2, 49, "Griffe", "Handles", ["Metall, matt schwarz", "Metal, matt black"], "In die Türe eingelassen", "Set into the door"],
  planksWide(74, 92),
];
const entries: Record<string, Entry[]> = {
  "tour-entrance": [aeris(69, 32), niche(84, 79), [69.1, 66, "Griffleiste", "Handle profile", ["Metall, schwarz gebürstet", "Metal, brushed black"], "Senkrecht, in der Front", "Vertical, set into the front"], herringbone(47, 90)],
  "sr-garderobe": [aeris(20, 45), niche(70, 66), [23.6, 75, "Griffleiste", "Handle profile", ["Metall, schwarz gebürstet", "Metal, brushed black"], "Senkrecht, in der Front", "Vertical, set into the front"], herringbone(50, 94)],
  "tour-wine": [
    [58, 45, "Regal und Decke", "Shelving and ceiling", "SARTO Rovere chiaro", "Helle Eichenoptik", "Light oak look"],
    [24, 66, "Weinkühler", "Wine cooler", "Miele", "Schwarze Glasfront", "Black glass front"],
    [81, 77, "Waschbecken und Armatur", "Basin and tap", ["Gessi, gebürstete Bronze", "Gessi, brushed bronze"], "Dazu ein rundes, braunes Aufsatzbecken", "With a round brown vessel basin"],
    [51, 94, "Bank", "Bench", ["Buche", "Beech"], "Schwarz geölt", "Black oiled"],
    herringbone(27, 96),
  ],
  "tour-library": [
    [52, 69, "Tischplatte", "Table top", "Eclos Phantome", "Mineralische Oberfläche von Cosentino mit heller Aderung", "Mineral surface by Cosentino with light veining"],
    [5, 40, "Schrankfronten", "Cabinet fronts", "SARTO Rovere bruno", "Holzdekor mit fühlbarer Maserung", "Wood decor with a grain you can feel"],
    chevron(25, 92),
  ],
  "tour-kitchen-2": [
    [27, 76, "Fronten", "Fronts", "SARTO Noce scuro", "Dunkles Holzdekor mit fühlbarer Maserung", "Dark wood decor with a grain you can feel"],
    [65, 62.5, "Abdeckung", "Worktop", "Dekton Marmorio", "Sichtbare Kante von 6 cm", "Visible edge of 6 cm"],
    [93, 60, "Regal", "Shelving", "Dekton Marmorio", "Tablare aus Stein, 28 mm stark", "Stone shelves, 28 mm thick"],
    [47, 76, "Vitrine", "Display cabinet", ["Riffelglas, Bronze", "Reeded glass, bronze"], "Von innen beleuchtet", "Lit from inside"],
    [48, 50, "Armatur", "Tap", ["Gessi, Bronze", "Gessi, bronze"], "Mit ausziehbarer Brause", "With pull-out spray"],
    [46, 60, "Kochfeld", "Hob", "Bora", "Induktion, Dunstabzug im Kochfeld", "Induction, extractor in the hob"],
    [82.5, 50, "Backofen und Steamer", "Oven and steam oven", "Miele", "Grifflos, Obsidianschwarz", "Handleless, obsidian black"],
    chevron(60, 95),
  ],
  "sr-kueche-ansicht": [
    [62, 76, "Fronten", "Fronts", "SARTO Noce scuro", "Dunkles Holzdekor mit fühlbarer Maserung", "Dark wood decor with a grain you can feel"],
    [72, 59.5, "Abdeckung", "Worktop", "Dekton Marmorio", "Sichtbare Kante von 6 cm", "Visible edge of 6 cm"],
    [60, 54, "Kochfeld", "Hob", "Bora", "Induktion, Dunstabzug im Kochfeld", "Induction, extractor in the hob"],
    [63, 44, "Backofen und Steamer", "Oven and steam oven", "Miele", "Grifflos, Obsidianschwarz", "Handleless, obsidian black"],
    [37, 45, "Armatur", "Tap", ["Gessi, Bronze", "Gessi, bronze"], "Mit ausziehbarer Brause", "With pull-out spray"],
    chevron(86, 84),
  ],
  "tour-consultation": [[41, 48, "Schiebeelemente", "Sliding panels", "SARTO Noce caldo", "Warme Nussbaumoptik", "Warm walnut look"], [70, 45, "Wand", "Wall", ["Vliestapete, schwarz", "Non-woven wallpaper, black"], "Mit feiner Leinenstruktur", "With a fine linen texture"], ...consultation],
  "tour-consultation-open": [[33, 48, "Schiebeelemente", "Sliding panels", "SARTO Noce caldo", "Warme Nussbaumoptik", "Warm walnut look"], [46, 38, "Wand", "Wall", ["Vliestapete, schwarz", "Non-woven wallpaper, black"], "Mit feiner Leinenstruktur", "With a fine linen texture"], ...consultation],
  "tour-office": office,
  "tour-office-open": [
    [67, 46, "Arbeitsfläche und Rückwand", "Worktop and back panel", ["Calacatta, Quarzit", "Calacatta, quartzite"], "Naturstein, die Platte ist bereits ausgewählt", "Natural stone, the slab has already been chosen"],
    [53, 48, "Armatur", "Tap", "Gessi", "Gefiltertes Wasser, heiss, kalt oder mit Kohlensäure", "Filtered water, hot, cold or sparkling"],
    [27.4, 30, "Türbeschlag", "Door fitting", ["Einschubtüren", "Pocket doors"], "Die Türen verschwinden seitlich im Möbel", "The doors slide into the sides of the unit"],
    ...office,
  ],
  "tour-wardrobe": [
    [78, 34, "Fronten", "Fronts", ["MDF, lackiert", "MDF, lacquered"], "Helles, warmes Weiss", "Light, warm white"],
    [84.1, 53, "Griffe", "Handles", ["In die Front gefräst", "Milled into the front"], "Eine Lösung aus unserer Werkstatt", "A solution from our workshop"],
    [12, 50, "Türen", "Doors", ["Braunglas", "Brown glass"], "Kleider und Fächer bleiben sichtbar", "Clothes and shelves stay visible"],
    [54, 38, "Innenausbau", "Interior", "SARTO Lino", "Dekor in Sandbeige", "Decor in sand beige"],
    planksWide(27, 90),
  ],
  "tour-bedroom": [
    cashmere(83.5, 40),
    [92, 40, "Schminknische", "Dressing niche", "Silestone Jardin Emerald", "Dunkelgrün, glänzend", "Dark green, glossy"],
    [50, 54, "Kopfteil", "Headboard", ["Wollstoff von Kvadrat", "Wool fabric by Kvadrat"], "90% Wolle, 10% Nylon", "90% wool, 10% nylon"],
    night(5, 80),
    planks(20, 90),
  ],
  "tour-cabinets": [night(30, 55), jasmine(20, 80, "Insel", "Island"), cashmere(5, 74), planks(45, 92)],
  "tour-kitchen-1": [
    cashmere(43, 82),
    jasmine(60, 65.5, "Abdeckung", "Worktop"),
    [38, 68.6, "Griffleiste", "Handle profile", ["Aluminium, schwarz", "Aluminium, black"], "Durchgehend, ohne aufgesetzte Griffe", "Continuous, no surface-mounted handles"],
    [50, 64.4, "Kochfeld", "Hob", "Bora", "Induktion, Dunstabzug im Kochfeld", "Induction, extractor in the hob"],
    [28.5, 51, "Backofen und Steamer", "Oven and steam oven", "Electrolux", "Übereinander im Hochschrank", "One above the other in the tall unit"],
    [55.6, 50, "Armatur", "Tap", "Dornbracht", "Gefiltertes Wasser, gekühlt, sprudelnd oder heiss", "Filtered water, chilled, sparkling or hot"],
    planks(24, 93),
  ],
  "sr-reduit": [cashmere(45, 38), jasmine(34, 55), [24, 48, "Armatur", "Tap", ["Gessi, Edelstahl", "Gessi, stainless steel"], "Gebürstet, mit ausziehbarer Brause", "Brushed, with pull-out spray"], [45, 84, "Boden", "Floor", ["Keramikplatten, steingrau", "Ceramic tiles, stone grey"], "Im Format 60 × 120 cm", "Measuring 60 × 120 cm"]],
  "sr-dusche": [[52, 48, "Duschwand", "Shower wall", ["Keramikmosaik, Terrakotta", "Ceramic mosaic, terracotta"], "Kleine Steine in gebranntem Rot", "Small tiles in burnt red"], sabbia(77, 71), grooved(75, 90), bronzeTap(87, 58.5), sandTiles(45, 93)],
  "sr-wc": [sabbia(71, 68), grooved(60, 80), bronzeTap(58, 53), sandTiles(50, 96)],
  "tour-bath": [
    [21, 81, "Waschtisch", "Vanity top", "Sensa Taj Mahal", "Naturquarzit von Cosentino", "Natural quartzite by Cosentino"],
    [24, 89, "Fronten", "Fronts", "SARTO Noce dorato", "Nussbaumdekor, grifflos", "Walnut decor, handleless"],
    [36, 62, "Wand", "Wall", ["Keramikplatten in Steinoptik", "Ceramic tiles, stone look"], "Im Format 120 × 278 cm", "Measuring 120 × 278 cm"],
    [5, 70, "Armaturen", "Taps", ["Dornbracht, Platin", "Dornbracht, platinum"], "Gebürstet", "Brushed"],
    [75, 88, "Badewanne", "Bathtub", "Duravit", "160 × 75 cm", "160 × 75 cm"],
    [48, 96, "Boden", "Floor", ["Keramikmosaik, Rauten", "Ceramic mosaic, diamonds"], "Mit umlaufendem Fries", "With a border"],
  ],
  "sr-waschtisch": [
    [50, 71.6, "Waschtisch", "Vanity top", "Sensa Taj Mahal", "Naturquarzit von Cosentino", "Natural quartzite by Cosentino"],
    [50, 77, "Fronten", "Fronts", "SARTO Noce dorato", "Nussbaumdekor, grifflos", "Walnut decor, handleless"],
    [34, 66, "Armaturen", "Taps", ["Dornbracht, Platin", "Dornbracht, platinum"], "Gebürstet", "Brushed"],
    [50, 56, "Spiegelschrank", "Mirror cabinet", ["Spiegel, braun getönt", "Mirror, tinted brown"], "Licht oben und unten", "Light above and below"],
    [92, 60, "Wand", "Wall", ["Keramikplatten in Steinoptik", "Ceramic tiles, stone look"], "Im Format 120 × 278 cm", "Measuring 120 × 278 cm"],
    [50, 93, "Boden", "Floor", ["Keramikmosaik, Rauten", "Ceramic mosaic, diamonds"], "Mit umlaufendem Fries", "With a border"],
  ],
};

export function materialsOf(image: string, locale: Locale): Material[] {
  const i = locale === "de" ? 0 : 1;
  return (entries[image] ?? []).map(([x, y, partDe, partEn, name, noteDe, noteEn]) => ({ x, y, part: i ? partEn : partDe, name: typeof name === "string" ? name : name[i], note: i ? noteEn : noteDe }));
}
