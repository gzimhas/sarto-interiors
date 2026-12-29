import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BathSwitch, SwapView } from "@/components/Interactive";
import { Hero } from "@/components/sections/Hero";
import { LineToJoint } from "@/components/sections/LineToJoint";
import { ExpertiseGrid, FinalCta, PathsGrid, WorkStrip } from "@/components/sections/Shared";
import { Action, Container, Section } from "@/components/ui";
import { getDictionary, images, picture } from "@/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, section: "home" });
}

/** Product worlds on the homepage show finished work, not concept visuals. */
const expertisePhotos = {
  kitchens: "villa-kitchen",
  wardrobes: "chalet-wardrobe",
  bathrooms: "villa-vanity",
  interiors: "villa-hall",
} as const;

const jointLabels = {
  de: { eq: "EQ", height: "raumhoch", joint: "Fuge", plinth: "Sockel" },
  en: { eq: "EQ", height: "full height", joint: "Joint", plinth: "Plinth" },
} as const;

/**
 * Homepage v7 (29.12.2026): joinery first, the complete interior as an extra.
 * Hero with two finished kitchens · experience · one piece or the whole
 * bathroom · work · «Vom Strich zur Fuge» · offer · three ways in · showroom.
 */
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = getDictionary(locale);
  const h = t.home;
  const wall = images["efh-wall"];

  return (
    <>
      <Hero locale={locale} />

      {/* Breadth of finished work, stated once and plainly. */}
      <section className="bg-ivory text-charcoal">
        <Container>
          <ul className="grid grid-cols-2 border-b border-charcoal/15 md:grid-cols-4">
            {t.projects.experience.items.map((item, i) => (
              <li
                key={item}
                className={`py-6 pr-4 text-[0.9375rem] leading-snug text-charcoal/80 md:py-8 ${
                  i > 0 ? "md:border-l md:border-charcoal/15 md:pl-6" : ""
                } ${i % 2 === 1 ? "border-l border-charcoal/15 pl-4 md:pl-6" : ""}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* One piece, or the whole room */}
      <Section>
        <Container>
          <BathSwitch t={h.bath} piece={picture("sr-bad-moebel", locale)} room={picture("sr-bad-raum", locale)} contact={href(locale, "contact")} />
        </Container>
      </Section>

      {/* Work: proof before promise */}
      <Section tone="ivory-deep">
        <Container>
          <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-h2 md:col-span-6">{h.work.headline}</h2>
            <p className="max-w-md text-[0.9375rem] text-charcoal/70 md:col-span-5 md:col-start-8">{h.work.intro}</p>
          </div>
          <WorkStrip locale={locale} />
          <div className="mt-14">
            <Action href={href(locale, "projects")}>{h.work.cta}</Action>
          </div>
        </Container>
      </Section>

      {/* Leitmotiv */}
      {wall?.src && (
        <LineToJoint
          headline={h.joint.headline}
          intro={h.joint.intro}
          steps={h.joint.steps}
          caption={h.joint.caption}
          photo={{ src: wall.src, alt: wall.alt[locale] }}
          labels={jointLabels[locale]}
        />
      )}

      {/* Workshop: the four decisions behind the joint */}
      <Section tone="cocoa" className="!pt-0">
        <Container>
          <ul className="grid border-t border-ivory/15 md:grid-cols-4">
            {h.joint.themes.map((th, i) => (
              <li key={th.title} className={`py-8 md:pr-8 ${i > 0 ? "border-t border-ivory/15 md:border-l md:border-t-0 md:pl-8" : ""}`}>
                <h3 className="display text-h3">{th.title}</h3>
                <p className="mt-3 max-w-xs text-[0.9375rem] text-ivory/70">{th.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/15 pt-8">
            <p className="max-w-md text-[0.9375rem] text-ivory/70">{h.joint.workshop}</p>
            <Action href={href(locale, "craft")} tone="light">
              {h.joint.cta}
            </Action>
          </div>
        </Container>
      </Section>

      {/* Product worlds, in photographs */}
      <Section tone="ivory-deep">
        <Container>
          <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-h2 md:col-span-6">{t.expertise.areas.headline}</h2>
            <p className="max-w-md text-[0.9375rem] text-charcoal/70 md:col-span-5 md:col-start-8">{t.expertise.areas.intro}</p>
          </div>
          <ExpertiseGrid locale={locale} ctaLabel={h.expertise.cta} images={expertisePhotos} />
          <ul className="mt-16 grid gap-x-8 gap-y-6 border-t border-charcoal/20 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.expertise.areas.items.map((a) => (
              <li key={a.label}>
                <p className="text-[0.8125rem] text-walnut">{a.label}</p>
                <p className="mt-1 max-w-[16rem] text-[1rem] leading-snug">{a.title}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Action href={href(locale, "expertise")}>{t.expertise.areas.cta}</Action>
          </div>
        </Container>
      </Section>

      {/* Three ways in */}
      <Section>
        <Container>
          <h2 className="mb-14 text-h2">{h.paths.headline}</h2>
          <PathsGrid locale={locale} />
        </Container>
      </Section>

      {/* Showroom: a wall to open, clearly labelled as planned */}
      <Section tone="ivory-deep">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <h2 className="text-h2">{h.showroom.headline}</h2>
              <p className="mt-6 max-w-md text-[1.0625rem] text-charcoal/85">{h.showroom.text}</p>
              <p className="mt-4 max-w-md text-[0.875rem] text-charcoal/70">{h.showroom.status}</p>
              <Action href={`${href(locale, "showroom")}#rundgang`} className="mt-8">
                {h.showroom.cta}
              </Action>
            </div>
            <div className="lg:col-span-8">
              <SwapView t={t.swaps.office} closed={picture("sr-buero-geschlossen", locale)} open={picture("sr-buero-offen", locale)} ratio="1670 / 941" sizes="(min-width:1024px) 66vw, 100vw" />
            </div>
          </div>
        </Container>
      </Section>

      <FinalCta
        locale={locale}
        headline={h.final.headline}
        copy={h.final.copy}
        primary={h.final.primary}
        secondary={h.final.secondary}
        tertiary={h.final.tertiary}
      />
    </>
  );
}
