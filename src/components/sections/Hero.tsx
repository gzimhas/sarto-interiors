import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { getDictionary, images } from "@/content";

/**
 * Hero v6: the claim beside a finished piece of work.
 *
 * The one page-load moment of the site: a drafting line drops from above the
 * photograph and runs down the joint between two oak doors, then the part over
 * the photograph fades and the real joint remains («Vom Strich zur Fuge»).
 *
 * The photograph is shown uncropped (4:3, same as the file), so the joint
 * position in percent holds at every width. Measured on efh-wardrobe.jpg
 * (1600 x 1200): joint at x 936 to 940, doors from y 304 to 1120.
 */
const PHOTO = "efh-wardrobe";
const JOINT = { x: 58.6, top: 25.3, bottom: 6.7 }; // percent of the photograph

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.hero;
  const photo = images[PHOTO];

  return (
    <section className="relative overflow-hidden bg-cocoa text-ivory">
      <div className="mx-auto grid w-full max-w-[1480px] px-gutter pb-14 pt-32 md:min-h-[100svh] md:grid-cols-12 md:items-end md:gap-x-8 md:pb-20 md:pt-40">
        <div className="md:col-span-5 md:pb-10">
          <h1 className="text-hero max-w-[9ch]">{t.headline}</h1>
          <p className="mt-8 max-w-sm text-[1.0625rem] leading-relaxed text-ivory/80">{t.sub}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={href(locale, "projects")} className="link-line text-[0.9375rem] font-medium">
              {t.primary}
            </Link>
            <Link
              href={href(locale, "contact")}
              className="border border-ivory/50 px-5 py-3 text-[0.8125rem] tracking-[0.04em] transition-colors hover:border-ivory hover:bg-ivory/10 focus-visible:border-ivory"
            >
              {t.secondary}
            </Link>
          </div>
        </div>

        <figure className="relative mt-20 md:col-span-7 md:-mr-gutter md:mt-0">
          <div className="relative w-full bg-cocoa-soft" style={{ aspectRatio: "4 / 3" }}>
            {photo?.src && (
              <Image
                src={photo.src}
                alt={photo.alt[locale]}
                fill
                priority
                sizes="(min-width:768px) 60vw, 100vw"
                className="object-cover"
              />
            )}
            {/* Drafting line above the photograph, kept after the sequence. */}
            <span
              aria-hidden="true"
              className="hero-lead"
              style={{ left: `calc(${JOINT.x}% - 0.5px)`, bottom: "100%" }}
            />
            {/* The same line over the photograph: drawn, then handed over to the real joint. */}
            <span
              aria-hidden="true"
              className="hero-joint"
              style={{ left: `calc(${JOINT.x}% - 0.5px)`, top: 0, bottom: `${JOINT.bottom}%` }}
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
