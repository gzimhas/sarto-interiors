import { EditorialImage } from "../EditorialImage";
import { Reveal } from "../Reveal";
import { BathSwitch } from "../Interactive";
import { ExpertiseGrid, FinalCta, OfferList, PageIntro } from "../sections/Shared";
import { Action, Container, Eyebrow, Section } from "../ui";
import { getDictionary, picture } from "@/content";
import type { Locale } from "@/lib/i18n";
import { href, type ExpertiseKey } from "@/lib/routes";

export function ExpertiseIndexPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const e = t.expertise;
  return (
    <>
      <PageIntro eyebrow={e.eyebrow} headline={e.headline} lede={e.intro} />

      <div className="bg-ivory pb-section">
        <Container>
          <ul className="grid grid-cols-3 gap-2 sm:gap-6">
            {["sr-ankleide", "sr-weinkeller", "sr-dusche"].map((id, i) => (
              <li key={id}>
                <EditorialImage id={id} locale={locale} ratio="4 / 3" sizes="(min-width:640px) 33vw, 100vw" priority={i === 0} />
              </li>
            ))}
          </ul>
        </Container>
      </div>

      {/* The offer in four parts: joinery first */}
      <Section tone="ivory-deep">
        <Container>
          <OfferList locale={locale} />
        </Container>
      </Section>

      {/* Four product worlds */}
      <Section>
        <Container>
          <Reveal className="mb-14">
            <Eyebrow>{e.worldsLabel}</Eyebrow>
            <h2 className="mt-6 text-h2">{e.worldsHeadline}</h2>
          </Reveal>
          <ExpertiseGrid locale={locale} ctaLabel={t.common.readMore} />
        </Container>
      </Section>

      <FinalCta locale={locale} headline={t.home.final.headline} copy={t.home.final.copy} primary={t.home.final.primary} secondary={t.home.final.secondary} tertiary={t.home.final.tertiary} />
    </>
  );
}

export function ExpertiseDetailPage({ locale, entryKey }: { locale: Locale; entryKey: ExpertiseKey }) {
  const t = getDictionary(locale);
  const e = t.expertise;
  const entry = e.entries.find((x) => x.key === entryKey)!;

  return (
    <>
      <PageIntro eyebrow={e.eyebrow} headline={entry.title} lede={entry.lede} />

      <div className="bg-ivory pb-section">
        <Container>
          <Reveal>
            <EditorialImage id={entry.image} locale={locale} ratio="21 / 9" sizes="100vw" priority />
          </Reveal>
        </Container>
      </div>

      <Section tone="ivory-deep" className="pt-0">
        <Container>
          <div className="grid gap-14 border-t border-charcoal/15 pt-14 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <Eyebrow>{entry.materials.title}</Eyebrow>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-charcoal/85">{entry.materials.text}</p>
            </Reveal>
            <Reveal className="md:col-span-3 md:col-start-7" delay={80}>
              <Eyebrow>{entry.applications.title}</Eyebrow>
              <ul className="mt-5 space-y-2 text-[0.9375rem] text-charcoal/80">
                {entry.applications.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="md:col-span-3" delay={140}>
              <Eyebrow>{entry.options.title}</Eyebrow>
              <ul className="mt-5 space-y-2 text-[0.9375rem] text-charcoal/80">
                {entry.options.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal className="mt-16 grid gap-8 border-t border-charcoal/15 pt-14 md:grid-cols-12">
            <div className="md:col-span-3">
              <Eyebrow>{entry.execution.title}</Eyebrow>
            </div>
            <div className="md:col-span-7">
              <p className="text-lede text-charcoal/85">{entry.execution.text}</p>
              <Action href={`${href(locale, "contact")}?path=private&topic=${entryKey}&need=furniture`} className="mt-10">
                {e.detailCta}
              </Action>
            </div>
          </Reveal>
        </Container>
      </Section>

      {entryKey === "bathrooms" && (
        <Section>
          <Container>
            <BathSwitch t={t.home.bath} piece={picture("sr-bad-moebel", locale)} room={picture("sr-bad-raum", locale)} contact={href(locale, "contact")} />
          </Container>
        </Section>
      )}

      {entryKey === "kitchens" && (
        <Section id="fronten" tone="cocoa">
          <Container>
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <h2 className="text-h2 md:col-span-6">{e.qualities.headline}</h2>
              <p className="max-w-lg text-[1rem] text-ivory/80 md:col-span-6">{e.qualities.text}</p>
            </div>
            <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {e.qualities.items.map((q) => (
                <li key={q.title} className="flex flex-col border-t border-ivory/30 pt-5">
                  <h3 className="display text-h3">{q.title}</h3>
                  <p className="mb-5 mt-3 text-[1rem] leading-relaxed text-ivory/80">{q.text}</p>
                  <p className="mt-auto text-[0.9375rem] leading-relaxed">
                    <span className="block text-[0.8125rem] text-ivory/70">{e.qualities.suitsLabel}</span>
                    {q.suits}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {entryKey === "kitchens" && (
        <Section>
          <Container>
            <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
              <h2 className="text-h2 md:col-span-6">{e.series.headline}</h2>
              <p className="max-w-lg text-[1rem] text-charcoal/80 md:col-span-6">{e.series.text}</p>
            </div>
            <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
              {e.series.cards.map((c) => (
                <li key={c.image}>
                  <EditorialImage id={c.image} locale={locale} ratio="3 / 2" sizes="(min-width:768px) 50vw, 100vw" />
                  <p className="mt-5 text-[0.8125rem] text-walnut">{c.label}</p>
                  <h3 className="display mt-2 text-h3">{c.title}</h3>
                  <p className="mt-3 max-w-md text-[0.9375rem] text-charcoal/75">{c.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.75rem] text-charcoal/70">{e.series.caption}</p>
          </Container>
        </Section>
      )}

      <Section tone={entryKey === "bathrooms" || entryKey === "kitchens" ? "ivory-deep" : "ivory"}>
        <Container>
          <Eyebrow className="mb-10">{e.otherLabel}</Eyebrow>
          <ExpertiseGrid locale={locale} ctaLabel={t.common.readMore} exclude={entryKey} />
        </Container>
      </Section>
    </>
  );
}
