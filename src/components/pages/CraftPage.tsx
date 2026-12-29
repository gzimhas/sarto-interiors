import { EditorialImage } from "../EditorialImage";
import { Reveal } from "../Reveal";
import { LineToJoint } from "../sections/LineToJoint";
import { FinalCta, PageIntro, ProcessList } from "../sections/Shared";
import { Container, Eyebrow, Section } from "../ui";
import { getDictionary, images } from "@/content";
import type { Locale } from "@/lib/i18n";

const jointLabels = {
  de: { eq: "EQ", height: "raumhoch", joint: "Fuge", plinth: "Sockel" },
  en: { eq: "EQ", height: "full height", joint: "Joint", plinth: "Plinth" },
} as const;

export function CraftPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.craft;
  const joint = t.home.joint;
  const wall = images["efh-wall"];
  return (
    <>
      <PageIntro eyebrow={c.eyebrow} headline={c.headline} lede={c.lede} dark />

      {wall?.src && <LineToJoint headline={joint.headline} intro={joint.intro} steps={joint.steps} caption={joint.caption} photo={{ src: wall.src, alt: wall.alt[locale] }} labels={jointLabels[locale]} />}

      <Section>
        <Container>
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
            {c.chapters.map((ch) => (
              <li key={ch.eyebrow}>
                <EditorialImage id={ch.image} locale={locale} ratio="4 / 3" sizes="(min-width:768px) 33vw, 100vw" />
                <Eyebrow className="mt-6">{ch.eyebrow}</Eyebrow>
                <h2 className="display mt-3 text-h3">{ch.headline}</h2>
                <p className="mt-3 text-[0.9375rem] text-charcoal/80">{ch.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="ivory-deep">
        <Container>
          <Reveal className="mb-12">
            <Eyebrow>{c.process.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-h2">{c.process.headline}</h2>
          </Reveal>
          <ProcessList steps={c.process.steps} note={c.process.note} />
        </Container>
      </Section>

      <FinalCta locale={locale} headline={t.home.final.headline} copy={t.home.final.copy} primary={t.home.final.primary} secondary={t.home.final.secondary} tertiary={t.home.final.tertiary} />
    </>
  );
}
