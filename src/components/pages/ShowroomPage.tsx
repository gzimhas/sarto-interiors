import { Reveal } from "../Reveal";
import { ShowroomTour } from "../ShowroomTour";
import { PageIntro, ZoneList } from "../sections/Shared";
import { Action, Container, Eyebrow, Section } from "../ui";
import { getDictionary, images, site } from "@/content";
import { tourStops, tourText } from "@/content/tour";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function ShowroomPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const s = t.showroom;
  const a = site.contact.address;
  const tour = tourText[locale];
  const ids = ["sr-uebersicht", ...Object.values(tourStops).flatMap((x) => (x.open ? [x.image, x.open.image] : [x.image]))];
  const pictures = Object.fromEntries(
    ids.map((id) => {
      const i = images[id];
      return [id, { src: i.src ?? "", alt: i.alt[locale], width: i.width ?? 16, height: i.height ?? 9 }];
    }),
  );
  return (
    <>
      <PageIntro eyebrow={s.eyebrow} headline={s.headline} lede={s.lede} />

      {/* The tour: rooms, two walls to open, a selection that goes into the enquiry */}
      <section id="rundgang" className="scroll-mt-16 bg-cocoa pb-section pt-16 text-ivory md:pt-20">
        <Container className="mb-10">
          <div className="grid gap-5 md:grid-cols-12 md:items-end">
            <h2 className="text-h2 md:col-span-6">{tour.headline}</h2>
            <p className="max-w-lg text-[1rem] text-ivory/80 md:col-span-6">{tour.text}</p>
          </div>
        </Container>
        <ShowroomTour locale={locale} pictures={pictures} zones={s.zones} swaps={t.swaps} contact={href(locale, "contact")} />
        <Container className="mt-12">
          <p className="max-w-2xl text-[0.8125rem] text-ivory/70">{s.status}</p>
        </Container>
      </section>

      <Section>
        <Container>
          <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2">
            {s.choices.map((c) => (
              <li key={c.title} className="border-t border-charcoal/20 pt-6">
                <h2 className="display text-h3">{c.title}</h2>
                <p className="mt-3 max-w-lg text-[1rem] text-charcoal/80">{c.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Areas */}
      <Section tone="ivory-deep">
        <Container>
          <h2 className="mb-12 text-h2">{s.zonesLabel}</h2>
          <ZoneList zones={s.zones} locale={locale} />
          <p className="mt-14 border-t border-charcoal/20 pt-6 text-[0.9375rem] text-charcoal/80">{s.terrace}</p>
        </Container>
      </Section>

      {/* Visit */}
      <Section tone="cocoa">
        <Container>
          <Reveal className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="text-h1">{s.visit.headline}</h2>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-[1rem] text-ivory/75">{s.visit.text}</p>
              <div className="mt-6">
                <Eyebrow className="text-ivory/70">{s.visit.addressLabel}</Eyebrow>
                <p className="mt-2 text-[0.9375rem] text-ivory/85">
                  SARTO Showroom
                  <br />
                  {a.street}
                  <br />
                  {a.zip} {a.city}
                </p>
                <a href={site.contact.mapsUrl} target="_blank" rel="noreferrer" className="link-line mt-3 inline-block text-[0.8125rem] text-ivory/70">
                  {s.visit.mapLabel}
                </a>
              </div>
              <Action href={`${href(locale, "contact")}?path=private&type=showroom`} tone="light" className="mt-8">
                {s.visit.button}
              </Action>
              <div className="mt-5">
                <Action href={`${href(locale, "contact")}?path=private`} tone="light">
                  {s.visit.project}
                </Action>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
