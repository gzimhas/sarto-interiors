import type { ExpertiseKey } from "@/lib/routes";

export type Surface =
  | "walnut"
  | "walnut-dark"
  | "stone"
  | "stone-light"
  | "cocoa"
  | "ivory"
  | "oak";

export type ImageStatus =
  /** A real photograph of executed work, cleared for use. */
  | "REAL"
  /** A conceptual visual (rendering, mood image). Always labelled, never presented as executed work. */
  | "CONCEPT_IMAGE"
  /** No genuine photograph yet. The placeholder surface is shown, labelled. */
  | "REAL_IMAGE_REQUIRED";

export type Localized = Record<"de" | "en", string>;

export type ImageAsset = {
  id: string;
  status: ImageStatus;
  /** Path under /public, or an absolute URL for cleared remote images. */
  src?: string;
  width?: number;
  height?: number;
  /** Placeholder rendering while src is missing. */
  surface: Surface;
  gap?: "h" | "v" | "none";
  alt: Localized;
  /** Shown as a small caption where the context asks for a source, e.g. group projects. */
  credit?: Localized;
  /** Shot brief for the photographer, from the master brief. */
  brief: string;
};

export type ProjectCategory = ExpertiseKey | "hospitality" | "workplace";

export type Project = {
  id: string;
  /** URL slug per language. */
  slug: Localized;
  /** pending: executed and photographed, release of scope/year/publication rights outstanding. */
  verification: "verified" | "pending";
  title: Localized;
  category: ProjectCategory;
  /** What kind of building, e.g. "Wohnüberbauung". */
  type: Localized;
  location: Localized;
  /** Cover image id. */
  image: string;
  /** Gallery image ids for the detail page. */
  gallery: string[];
  /** Short one-liner for cards. */
  teaser: Localized;
  /** Detail page copy. */
  intro: Record<"de" | "en", string[]>;
  /** Facts rendered as a definition list. Values are plain strings, TO_VERIFY where unknown. */
  facts: Record<"de" | "en", { label: string; value: string }[]>;
};

export type ProcessStep = { n: string; title: string; text: string };

/** Two states of the same room, switched by one button. */
export type Swap = { title: string; text: string; open: string; close: string };
/** Picture with label, title and text. */
export type PictureCard = { label: string; title: string; text: string; image: string };

export type ExpertiseEntry = {
  key: ExpertiseKey;
  title: string;
  short: string;
  lede: string;
  materials: { title: string; text: string };
  applications: { title: string; items: string[] };
  options: { title: string; items: string[] };
  execution: { title: string; text: string };
  image: string;
};

export type ShowroomZone = {
  id: string;
  title: string;
  text: string;
  /** Floor area from the design plan, e.g. "19 m²". */
  area?: string;
  surface: Surface;
  image?: string;
};

export type ContactFields = {
  pathLabel: string;
  paths: {
    private: { label: string; text: string };
    professional: { label: string; text: string };
    developer: { label: string; text: string };
  };
  name: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  projectType: string;
  projectTypes: string[];
  stage: string;
  stages: string[];
  /* Developer path */
  objectType: string;
  objectTypes: string[];
  units: string;
  scope: string;
  scopes: string[];
  timeframe: string;
  timeframes: string[];
  /** Costing of an apartment type, opened from the comparison of variants (?variant=a|b). */
  costing: { title: string; variant: string; variants: [string, string]; types: string; typesHint: string; compare: [string, string] };
  /** Shown when the whole bathroom is to be discussed. */
  bathNote: string;
  /** Furniture only, further fittings, complete interior, or open. */
  need: string;
  needs: string[];
  message: string;
  messageHint: string;
  files: string;
  filesHint: string;
  consent: string;
  /** Label of the link to the privacy notice, after the consent sentence. */
  privacyLink: string;
  unitsHint: string;
  /** Waitlist for the showroom (?type=showroom): e-mail only. */
  showroom: {
    title: string;
    text: string;
    name: string;
    submit: string;
    other: string;
    success: { title: string; text: string };
  };
  submit: string;
  sending: string;
  success: { title: string; text: string };
  error: string;
  required: string;
};

export type Dictionary = {
  meta: {
    siteName: string;
    /** Absolute title of the homepage: service first, brand last. */
    homeTitle: string;
    titleTemplate: string;
    description: string;
    ogDescription: string;
  };
  nav: {
    labels: Record<string, string>;
    menu: string;
    close: string;
    cta: string;
    switchLabel: string;
    skip: string;
  };
  common: {
    concept: string;
    conceptLong: string;
    visual: string;
    imageToFollow: string;
    toVerify: string;
    readMore: string;
    back: string;
    categories: Record<string, string>;
    gallery: string;
    facts: string;
    nextProject: string;
    allProjects: string;
    pendingNote: string;
  };
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      headline2: string;
      sub: string;
      primary: string;
      secondary: string;
      cards: PictureCard[];
      closing: string[];
    };
    bath: {
      headline: string;
      switchLabel: string;
      piece: { tab: string; text: string; cta: string };
      room: { tab: string; text: string; cta: string };
      partsLabel: string;
      parts: { key: string; title: string; text: string }[];
      caption: string;
    };
    work: { headline: string; intro: string; cta: string };
    joint: {
      headline: string;
      intro: string;
      steps: { title: string; text: string }[];
      caption: string;
      themes: { title: string; text: string }[];
      workshop: string;
      cta: string;
    };
    expertise: { headline: string; intro: string; cta: string };
    paths: {
      headline: string;
      cards: { key: "private" | "professional" | "developer"; label: string; title: string; text: string; cta: string; more?: string }[];
    };
    showroom: { headline: string; text: string; status: string; cta: string };
    final: { headline: string; copy: string; primary: string; secondary: string; tertiary: string };
  };
  swaps: { office: Swap; consultation: Swap };
  projects: {
    eyebrow: string;
    headline: string;
    intro: string;
    note: string;
    /** Element filter on the work page. */
    back: string;
    next: string;
    pictures: (n: number) => string;
    more: (n: number) => string;
    /** Breadth of experience, shown as a strip. */
    experience: { label: string; items: string[] };
    /** Work grouped by element; keys match workGroups ids. */
    groups: Record<string, { title: string; intro: string }>;
  };
  expertise: {
    eyebrow: string;
    headline: string;
    intro: string;
    series: { headline: string; text: string; cards: PictureCard[]; caption: string };
    qualities: { headline: string; text: string; suitsLabel: string; items: { title: string; text: string; suits: string }[] };
    entries: ExpertiseEntry[];
    detailCta: string;
    otherLabel: string;
    worldsLabel: string;
    worldsHeadline: string;
    areas: {
      label: string;
      headline: string;
      intro: string;
      items: { label: string; title: string; text: string }[];
      cta: string;
    };
  };
  professionals: {
    eyebrow: string;
    headline: string;
    lede: string;
    intro: string[];
    pillars: { title: string; text: string }[];
    example: { eyebrow: string; headline: string; text: string; caption: string };
    collaboration: { eyebrow: string; headline: string; steps: ProcessStep[] };
    cta: { headline: string; text: string; button: string };
  };
  developers: {
    eyebrow: string;
    headline: string;
    lede: string;
    intro: string[];
    variants: {
      eyebrow: string;
      headline: string;
      text: string;
      switchLabel: string;
      options: { tab: string; name: string; rows: string[]; price: string }[];
      changesLabel: string;
      changes: string[];
      priceLabel: string;
      sameLabel: string;
      same: string[];
      note: string;
      cta: string;
      drawing: string;
    };
    segmentsLabel: string;
    segments: { key: string; title: string; text: string; points: string[]; image: string }[];
    themesLabel: string;
    themesHeadline: string;
    themes: { title: string; text: string }[];
    process: { eyebrow: string; headline: string; steps: ProcessStep[]; note: string };
    cta: { headline: string; text: string; button: string };
  };
  craft: {
    eyebrow: string;
    headline: string;
    lede: string;
    chapters: { eyebrow: string; headline: string; text: string; image: string }[];
    process: { eyebrow: string; headline: string; steps: ProcessStep[]; note: string };
    production: { eyebrow: string; headline: string; steps: { title: string; text: string }[] };
  };
  story: {
    eyebrow: string;
    headline: string;
    lede: string;
    name: { headline: string; text: string[] };
    limani: { headline: string; text: string[]; note: string };
    values: { title: string; text: string }[];
    cta: string;
  };
  showroom: {
    eyebrow: string;
    headline: string;
    lede: string;
    status: string;
    choices: { title: string; text: string }[];
    movingLabel: string;
    zonesLabel: string;
    zones: ShowroomZone[];
    terrace: string;
    visit: { headline: string; text: string; button: string; project: string; addressLabel: string; mapLabel: string };
  };
  contact: {
    eyebrow: string;
    headline: string;
    lede: string;
    form: ContactFields;
    direct: { headline: string; address: string; email: string; phone: string; hours: string; showroom: string };
    showroomCta: string;
  };
  legal: {
    imprint: { title: string; text: string[] };
    privacy: { title: string; text: string[] };
  };
  footer: {
    claim: string;
    statement: string;
    navLabel: string;
    legalLabel: string;
    contactLabel: string;
    rights: string;
    limani: string;
    entity: string;
    pictures: string;
  };
};
