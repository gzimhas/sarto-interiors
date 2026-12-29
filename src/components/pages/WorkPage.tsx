import Link from "next/link";
import { EditorialImage } from "../EditorialImage";
import { Reveal } from "../Reveal";
import { OldWorkLinks } from "./OldWorkLinks";
import { Action, Container, Eyebrow, Section } from "../ui";
import { getDictionary, images, workCaption, workContext, workGroups } from "@/content";
import type { Locale } from "@/lib/i18n";
import { href, workHref, workKeys, type WorkKey } from "@/lib/routes";

/* ------------------------------------------------------------------
   Work: what SARTO has built, ordered by element rather than by building.
   No project pages, no addresses, no clients. The breadth shows in the
   mix of contexts under each image: villa, chalet, series of 58, office.
   ------------------------------------------------------------------ */

const isPortrait = (id: string) => {
  const a = images[id];
  return !!a && a.width !== undefined && a.height !== undefined && a.height > a.width;
};

/** Grid rhythm per group: a wide opener, then offset pairs and triplets. */
const slot = (i: number) => {
  const k = i % 6;
  switch (k) {
    case 0:
      return "md:col-span-7";
    case 1:
      return "md:col-span-5 md:pt-20";
    case 2:
      return "md:col-span-4";
    case 3:
      return "md:col-span-4 md:pt-12";
    case 4:
      return "md:col-span-4";
    default:
      return "md:col-span-6 md:col-start-4";
  }
};

function WorkFigure({ id, locale, index }: { id: string; locale: Locale; index: number }) {
  const portrait = isPortrait(id);
  const k = index % 6;
  const wide = k === 0 || k === 5;
  const ratio = portrait ? "4 / 5" : wide ? "3 / 2" : "4 / 3";
  const sizes = wide ? "(min-width:768px) 58vw, 100vw" : "(min-width:768px) 36vw, 100vw";
  return (
    <Reveal as="li" delay={(index % 3) * 80} className={slot(index)}>
      <figure id={id} className="scroll-mt-28">
        <EditorialImage id={id} locale={locale} ratio={ratio} sizes={sizes} />
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className="text-[0.875rem] text-charcoal/75">{workCaption(id, locale)}</span>
          <span className="eyebrow text-charcoal/70">{workContext(id, locale)}</span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

/** Overview: one picture per group, each leading to its own page. */
export function WorkPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.projects;
  return (
    <>
      <OldWorkLinks targets={Object.fromEntries(workKeys.map((k) => [k, workHref(locale, k)]))} />
      <div className="bg-ivory pb-8 pt-28 text-charcoal md:pb-12 md:pt-36">
        <Container className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-h1">{p.headline}</h1>
          </div>
          <p className="max-w-md text-[0.9375rem] text-charcoal/75 md:col-span-5 md:col-start-8 md:text-[1rem]">{p.intro}</p>
        </Container>
      </div>

      <Section className="!pt-0">
        <Container>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
            {workGroups.map((g, i) => (
              <li key={g.id} className={i === 0 ? "col-span-2 md:col-span-6" : "md:col-span-3"}>
                <Link href={workHref(locale, g.id as WorkKey)} className="group block">
                  <div className="overflow-hidden">
                    <EditorialImage
                      id={g.images[0]}
                      locale={locale}
                      fill={false}
                      ratio="var(--ratio)"
                      priority={i < 3}
                      settle={false}
                      sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"}
                      className={`transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.03] ${i === 0 ? "[--ratio:3/2] md:[--ratio:1.62]" : "[--ratio:4/5]"}`}
                    />
                  </div>
                  <h2 className="display mt-4 text-[1.3rem] leading-tight md:text-[1.6rem]">{p.groups[g.id].title}</h2>
                  <p className="mt-1 text-[0.8125rem] text-charcoal/70">{p.pictures(g.images.length)}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-xl text-[0.8125rem] text-charcoal/70">{p.note}</p>
        </Container>
      </Section>
    </>
  );
}

const FIRST = 6;

/** One group: six pictures at once, the rest on request. */
export function WorkGroupPage({ locale, group }: { locale: Locale; group: WorkKey }) {
  const t = getDictionary(locale);
  const p = t.projects;
  const index = workGroups.findIndex((g) => g.id === group);
  const g = workGroups[index];
  const copy = p.groups[group];
  const next = workGroups[(index + 1) % workGroups.length];
  const list = "grid gap-x-8 gap-y-10 md:grid-cols-12 md:gap-y-12";
  return (
    <>
      <div className="bg-ivory pb-8 pt-28 text-charcoal md:pb-10 md:pt-36">
        <Container className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Link href={href(locale, "projects")} className="link-line text-[0.875rem] text-charcoal/75">
              {p.back}
            </Link>
            <h1 className="mt-5 text-h1">{copy.title}</h1>
          </div>
          <p className="max-w-md text-[0.9375rem] text-charcoal/75 md:col-span-5 md:col-start-8 md:text-[1rem]">{copy.intro}</p>
        </Container>
      </div>

      <Section className="!pt-0">
        <Container>
          <ul className={list}>
            {g.images.slice(0, FIRST).map((id, i) => (
              <WorkFigure key={id} id={id} locale={locale} index={i} />
            ))}
          </ul>
          {g.images.length > FIRST && (
            <details className="group/more mt-12">
              <summary className="inline-block cursor-pointer list-none border border-charcoal px-5 py-3 text-[0.875rem] transition-colors hover:bg-charcoal hover:text-ivory group-open/more:hidden [&::-webkit-details-marker]:hidden">
                {p.more(g.images.length - FIRST)}
              </summary>
              <ul className={list}>
                {g.images.slice(FIRST).map((id, i) => (
                  <WorkFigure key={id} id={id} locale={locale} index={i} />
                ))}
              </ul>
            </details>
          )}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-charcoal/20 pt-8">
            <Action href={workHref(locale, next.id as WorkKey)}>
              {p.next} {p.groups[next.id].title}
            </Action>
            <Action href={`${href(locale, "contact")}?path=${group === "series" ? "developer" : "private"}`}>{t.home.hero.primary}</Action>
          </div>
        </Container>
      </Section>
    </>
  );
}
