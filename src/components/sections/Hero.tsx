import Link from "next/link";
import { EditorialImage } from "../EditorialImage";
import { getDictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

/**
 * Hero v7 (29.12.2026): joinery first.
 * One sentence of offer, then two finished kitchens side by side: the one-off
 * for a house and the series for a development. Both are photographs.
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.hero;
  return (
    <section className="bg-cocoa text-ivory">
      <div className="mx-auto w-full max-w-[1480px] px-gutter pb-14 pt-28 md:pb-20 md:pt-36">
        <p className="eyebrow text-ivory/75">{t.eyebrow}</p>
        <h1 className="mt-5 text-h1">
          {t.headline} <span className="block italic">{t.headline2}</span>
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-ivory/85 md:col-span-7">{t.sub}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-5 md:justify-end">
            <Link href={href(locale, "contact")} className="border border-ivory bg-ivory px-6 py-3.5 text-[0.875rem] font-medium text-charcoal transition-colors hover:bg-transparent hover:text-ivory">
              {t.primary}
            </Link>
            <Link href={href(locale, "projects")} className="link-line text-[0.9375rem] font-medium">
              {t.secondary}
            </Link>
          </div>
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {t.cards.map((c) => (
            <li key={c.image}>
              {/* The label stands above its picture, so the first screen already says what is shown. */}
              <p className="mb-3 text-[0.875rem] text-taupe">{c.label}</p>
              <EditorialImage id={c.image} locale={locale} ratio="4 / 3" sizes="(min-width:768px) 50vw, 100vw" priority settle={false} />
              <h2 className="display mt-5 text-h3">{c.title}</h2>
              <p className="mt-3 max-w-lg text-[0.9375rem] text-ivory/80">{c.text}</p>
            </li>
          ))}
        </ul>

        <p className="display mt-14 border-t border-ivory/20 pt-8 text-h3 italic">
          {t.closing.map((l) => (
            <span key={l} className="block max-w-[52ch]">
              {l}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
