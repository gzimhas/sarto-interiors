import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { LineToJoint } from "@/components/sections/LineToJoint";
import { ExpertiseGrid, FinalCta, PathsGrid, WorkStrip } from "@/components/sections/Shared";
import { Action, Container, Section } from "@/components/ui";
import { getDictionary, images } from "@/content";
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
 * Homepage v6 (Dec 2026): proof first.
 * Hero with a finished piece · experience · work · «Vom Strich zur Fuge» ·
 * product worlds in photographs · three ways in · showroom · contact.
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

      {/* Work: proof before promise */}
      <Section>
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
            <h2 className="text-h2 md:col-span-6">{h.expertise.headline}</h2>
            <p className="max-w-md text-[0.9375rem] text-charcoal/70 md:col-span-5 md:col-start-8">{h.expertise.intro}</p>
          </div>
          <ExpertiseGrid locale={locale} ctaLabel={h.expertise.cta} images={expertisePhotos} />
        </Container>
      </Section>

      {/* Three ways in */}
      <Section>
        <Container>
          <h2 className="mb-14 text-h2">{h.paths.headline}</h2>
          <PathsGrid locale={locale} />
        </Container>
      </Section>

      {/* Showroom: one honest line until it opens */}
      <section className="bg-ivory-deep py-14 text-charcoal md:py-16">
        <Container className="grid gap-6 md:grid-cols-12 md:items-baseline">
          <h2 className="display text-h3 md:col-span-4">{h.showroom.headline}</h2>
          <div className="md:col-span-5">
            <p className="text-[0.9375rem] text-charcoal/80">{h.showroom.text}</p>
            <p className="mt-2 text-[0.8125rem] text-charcoal/70">{h.showroom.status}</p>
          </div>
          <div className="md:col-span-3 md:justify-self-end">
            <Action href={href(locale, "showroom")}>{h.showroom.cta}</Action>
          </div>
        </Container>
      </section>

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
