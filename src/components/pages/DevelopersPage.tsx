import { EditorialImage } from "../EditorialImage";
import { VariantCompare } from "../Interactive";
import { Reveal } from "../Reveal";
import { PageIntro, ProcessList } from "../sections/Shared";
import { Action, Container, Eyebrow, Section } from "../ui";
import { getDictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

/**
 * For developers. Three project worlds, six things SARTO solves, a five-step
 * process and a dedicated enquiry path. No capacity figures, no price claims,
 * no date guarantees (brief, Oct 2026).
 */
export function DevelopersPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const d = t.developers;
  return (
    <>
      <PageIntro eyebrow={d.eyebrow} headline={d.headline} lede={d.lede} />

      <div className="bg-ivory pb-section">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <EditorialImage id="ueberbauung-06" locale={locale} ratio="16 / 10" sizes="(min-width:768px) 58vw, 100vw" priority withCredit />
            </Reveal>
            <Reveal className="space-y-5 md:col-span-4 md:col-start-9 md:pt-10" delay={100}>
              {d.intro.map((p) => (
                <p key={p} className="text-[1rem] text-charcoal/80">
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
        </Container>
      </div>

      {/* Same plan, two specifications: what an extra costs per apartment */}
      <Section tone="ivory-deep">
        <Container>
          <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <Eyebrow>{d.variants.eyebrow}</Eyebrow>
              <h2 className="mt-6 text-h2">{d.variants.headline}</h2>
            </div>
            <p className="max-w-lg text-[1rem] text-charcoal/80 md:col-span-6">{d.variants.text}</p>
          </div>
          <VariantCompare t={d.variants} contact={href(locale, "contact")} />
        </Container>
      </Section>

      {/* Three project worlds */}
      <Section>
        <Container>
          <Reveal className="mb-14">
            <Eyebrow>{d.segmentsLabel}</Eyebrow>
          </Reveal>
          <ul className="grid gap-x-8 gap-y-10 md:grid-cols-3">
            {d.segments.map((s, i) => (
              <Reveal as="li" key={s.key} delay={i * 80}>
                <EditorialImage id={s.image} locale={locale} ratio="3 / 2" sizes="(min-width:768px) 33vw, 100vw" withCredit />
                <h2 className="display mt-6 text-h3">{s.title}</h2>
                <p className="mt-2 text-[0.9375rem] text-charcoal/70">{s.text}</p>
                <ul className="mt-5 hidden space-y-2 border-t border-charcoal/15 pt-5 text-[0.9375rem] text-charcoal/80 md:block">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-taupe" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Six themes */}
      <Section tone="ivory-deep">
        <Container>
          <Reveal className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Eyebrow>{d.themesLabel}</Eyebrow>
              <h2 className="mt-6 text-h2">{d.themesHeadline}</h2>
            </div>
          </Reveal>
          <ul className="grid gap-x-10 border-t border-charcoal/15 sm:grid-cols-2 lg:grid-cols-3">
            {d.themes.map((th) => (
              <li key={th.title} className="border-b border-charcoal/15 py-6">
                <h3 className="font-sans text-[1.0625rem] font-medium tracking-normal">{th.title}</h3>
                <p className="mt-2 max-w-sm text-[0.9375rem] text-charcoal/75">{th.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Process: opens on request, so the enquiry stays close */}
      <Section tone="cocoa" className="!py-10 md:!py-14">
        <Container>
          <details className="group/steps">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
              <h2 className="text-h3 md:text-h2">{d.process.headline}</h2>
              <span aria-hidden="true" className="display shrink-0 text-h2 leading-none transition-transform duration-300 group-open/steps:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-8">
              <ProcessList steps={d.process.steps} note={d.process.note} tone="cocoa" />
            </div>
          </details>
        </Container>
      </Section>

      {/* CTA */}
      <Section>
        <Container>
          <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="text-h1">{d.cta.headline}</h2>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-[1rem] text-charcoal/75">{d.cta.text}</p>
              <Action href={`${href(locale, "contact")}?path=developer`} className="mt-8">
                {d.cta.button}
              </Action>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
