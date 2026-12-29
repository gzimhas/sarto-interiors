import Link from "next/link";
import { EditorialImage } from "../EditorialImage";
import { Reveal } from "../Reveal";
import { Action, Container, Eyebrow, Section } from "../ui";
import type { Locale } from "@/lib/i18n";
import { expertiseHref, href, type ExpertiseKey } from "@/lib/routes";
import { getDictionary } from "@/content";
import type { ProcessStep, ShowroomZone } from "@/content/types";

/* ---------------- Expertise grid (home + expertise index) ---------------- */
export function ExpertiseGrid({
  locale,
  ctaLabel,
  exclude,
  images,
}: {
  locale: Locale;
  ctaLabel: string;
  exclude?: ExpertiseKey;
  /** Photograph per product world, replacing the concept visual (homepage). */
  images?: Partial<Record<ExpertiseKey, string>>;
}) {
  const entries = getDictionary(locale).expertise.entries.filter((e) => e.key !== exclude);
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4">
      {entries.map((e, i) => (
        <Reveal as="li" key={e.key} delay={i * 80}>
          <Link href={expertiseHref(locale, e.key)} className="group block">
            <div className="overflow-hidden">
              <EditorialImage id={images?.[e.key] ?? e.image} locale={locale} ratio="4 / 5" sizes="(min-width:1024px) 25vw, 50vw" className="transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.03]" />
            </div>
            <h3 className="display mt-4 text-[1.3rem] leading-tight [hyphens:auto] sm:mt-6 sm:text-h3">{e.title}</h3>
            <p className="mt-2 hidden max-w-xs sm:block text-[0.9375rem] text-charcoal/75">{e.short}</p>
            <span className="link-line mt-3 inline-block text-[0.875rem] font-medium sm:mt-4">{ctaLabel}</span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

/* ---------------- The offer in four parts (expertise page) ---------------- */
export function OfferList({ locale }: { locale: Locale }) {
  const { items } = getDictionary(locale).expertise.areas;
  return (
    <ul className="border-t border-charcoal/20">
      {items.map((a) => (
        <li key={a.label} className="grid gap-3 border-b border-charcoal/20 py-8 md:grid-cols-12 md:gap-8">
          <p className="text-[0.875rem] text-walnut md:col-span-3 md:pt-2">{a.label}</p>
          <h2 className="display text-h3 md:col-span-4">{a.title}</h2>
          <p className="max-w-xl text-[1rem] text-charcoal/80 md:col-span-5">{a.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Process steps ---------------- */
export function ProcessList({ steps, note, tone = "ivory" }: { steps: ProcessStep[]; note?: string; tone?: "ivory" | "cocoa" }) {
  const line = tone === "cocoa" ? "border-ivory/15" : "border-charcoal/15";
  const muted = tone === "cocoa" ? "text-ivory/65" : "text-charcoal/70";
  const num = tone === "cocoa" ? "text-ivory/40" : "text-charcoal/70";
  return (
    <div>
      <ol className={`border-t ${line}`}>
        {steps.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 60} className={`grid gap-3 border-b ${line} py-7 md:grid-cols-12 md:gap-8`}>
            <span className={`display text-[1.4rem] ${num} md:col-span-1`}>{s.n}</span>
            <h3 className="display text-h3 md:col-span-5">{s.title}</h3>
            <p className={`max-w-md text-[0.9375rem] ${muted} md:col-span-6`}>{s.text}</p>
          </Reveal>
        ))}
      </ol>
      {note && <p className={`mt-6 max-w-2xl text-[0.8125rem] ${muted}`}>{note}</p>}
    </div>
  );
}



/* ---------------- Paths: private / architects / developers ---------------- */
const pathSection = { private: null, professional: "professionals", developer: "developers" } as const;

export function PathsGrid({ locale }: { locale: Locale }) {
  const p = getDictionary(locale).home.paths;
  return (
    <ul className="grid gap-y-14 md:grid-cols-3 md:gap-x-10">
      {p.cards.map((c) => {
        const more = pathSection[c.key];
        return (
          <li key={c.key} className="flex flex-col border-t border-charcoal/20 pt-7">
            <p className="text-[0.8125rem] text-walnut">{c.label}</p>
            <h3 className="display mt-3 text-h3">{c.title}</h3>
            <p className="mt-4 max-w-sm flex-1 text-[0.9375rem] text-charcoal/75">{c.text}</p>
            <div className="mt-8 flex flex-col items-start gap-4 md:min-h-[4.75rem]">
              <Action href={`${href(locale, "contact")}?path=${c.key}`}>{c.cta}</Action>
              {more && c.more && (
                <Link href={href(locale, more)} className="link-line text-[0.875rem] text-charcoal/70">
                  {c.more}
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------------- Final CTA (dark) ---------------- */
export function FinalCta({
  locale,
  headline,
  copy,
  primary,
  secondary,
  tertiary,
}: {
  locale: Locale;
  headline: string;
  copy: string;
  primary: string;
  /** Architects: opens the professional path. */
  secondary?: string;
  /** Developers: opens the developer path. */
  tertiary?: string;
}) {
  return (
    <Section tone="cocoa">
      <Container>
        <Reveal className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="text-h1">{headline}</h2>
          </div>
          <div className="md:col-span-5">
            <p className="max-w-sm text-[1rem] text-ivory/75">{copy}</p>
            <div className="mt-8 flex flex-col items-start gap-5">
              <Action href={`${href(locale, "contact")}?path=private`} tone="light">
                {primary}
              </Action>
              {secondary && (
                <Action href={`${href(locale, "contact")}?path=professional`} tone="light">
                  {secondary}
                </Action>
              )}
              {tertiary && (
                <Action href={`${href(locale, "contact")}?path=developer`} tone="light">
                  {tertiary}
                </Action>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ---------------- Page intro (inner pages) ---------------- */
export function PageIntro({
  eyebrow,
  headline,
  lede,
  dark = false,
  compact = false,
}: {
  eyebrow: string;
  headline: string;
  lede?: string;
  dark?: boolean;
  /** Less air above and below, for pages where the content must start high (contact, work). */
  compact?: boolean;
}) {
  const space = compact ? "pt-32 pb-10 md:pt-40 md:pb-12" : "pt-40 pb-16 md:pt-52 md:pb-24";
  return (
    <div className={`${dark ? "bg-cocoa text-ivory" : "bg-ivory text-charcoal"} ${space}`}>
      <Container>
        <Eyebrow className={dark ? "text-ivory/50" : ""}>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-h1">{headline}</h1>
        {lede && <p className={`mt-8 max-w-2xl text-lede ${dark ? "text-ivory/75" : "text-charcoal/75"}`}>{lede}</p>}
      </Container>
    </div>
  );
}
