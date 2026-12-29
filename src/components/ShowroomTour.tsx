"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { ShowroomZone, Swap } from "@/content/types";
import { TOUR_START, tourStops, tourText } from "@/content/tour";
import type { Locale } from "@/lib/i18n";

export type TourPicture = { src: string; alt: string; width: number; height: number };

type Leaving = { src: string; ratio: number; shift: number | null; x: number; y: number; key: number };

/**
 * A walk through the planned showroom. Each room is one picture; walking zooms
 * towards the chosen point and fades into the next room. On narrow screens the
 * picture is wider than the frame and can be swiped to look around.
 */
export function ShowroomTour({ locale, pictures, zones, swaps, contact }: { locale: Locale; pictures: Record<string, TourPicture>; zones: ShowroomZone[]; swaps: Record<"office" | "consultation", Swap>; contact: string }) {
  const t = tourText[locale];
  const [at, setAt] = useState(TOUR_START);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState<string[]>([tourStops[TOUR_START].zone]);
  const [kept, setKept] = useState<string[]>([]);
  const [leaving, setLeaving] = useState<Leaving | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const count = useRef(0);

  const stop = tourStops[at];
  const pic = pictures[stop.image];
  const zoneTitle = (id: string) => zones.find((z) => z.id === id)?.title ?? id;
  const nameOf = (id: string) => t.views[id] ?? zoneTitle(tourStops[id].zone);
  const zone = zones.find((z) => z.id === stop.zone);
  const all = new Set(Object.values(tourStops).map((s) => s.zone)).size;
  const isKept = kept.includes(stop.zone);

  /* Neighbouring rooms are fetched early, so a step never shows an empty frame. */
  useEffect(() => {
    const next = [...stop.exits.map((e) => tourStops[e.to].image), ...(stop.open ? [stop.open.image] : [])];
    next.forEach((id) => {
      const i = new window.Image();
      i.src = pictures[id].src;
    });
  }, [stop, pictures]);

  useEffect(() => {
    const f = frame.current;
    if (f) f.scrollLeft = (f.scrollWidth - f.clientWidth) * (stop.focus ?? 0.5);
  }, [stop]);

  const go = useCallback(
    (to: string, x = 50, y = 50) => {
      if (to === at) return;
      const shown = open && stop.open ? pictures[stop.open.image] : pic;
      count.current += 1;
      const f = frame.current;
      setLeaving({ src: shown.src, ratio: shown.width / shown.height, shift: f && f.scrollWidth > f.clientWidth ? f.scrollLeft : null, x, y, key: count.current });
      setAt(to);
      setOpen(false);
      setSeen((s) => (s.includes(tourStops[to].zone) ? s : [...s, tourStops[to].zone]));
      heading.current?.focus({ preventScroll: true });
    },
    [at, open, pic, pictures, stop],
  );

  const scene = (ratio: number) => ({ "--r": ratio, "--z": ratio > 1 ? 1.35 : 1 }) as CSSProperties;

  return (
    <div className="text-ivory">
      <div className="relative isolate overflow-hidden">
        {/* Soft backdrop, visible only beside narrow pictures */}
        <div aria-hidden="true" className="tour-backdrop" style={{ backgroundImage: `url(${pic.src})` }} />
        <div ref={frame} className="tour-frame">
          <div key={at} className="tour-scene tour-arrive" style={scene(pic.width / pic.height)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pic.src} alt={open ? "" : pic.alt} draggable={false} className="absolute inset-0 h-full w-full select-none object-cover" />
            {stop.open && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={pictures[stop.open.image].src}
                alt={open ? pictures[stop.open.image].alt : ""}
                draggable={false}
                className={`absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-700 motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`}
              />
            )}
            {stop.open && (
              <button type="button" onClick={() => setOpen((v) => !v)} className="tour-touch" style={{ left: `${stop.open.x}%`, top: `${stop.open.y}%` }}>
                {open ? swaps[stop.open.swap].close : swaps[stop.open.swap].open}
              </button>
            )}
            {stop.exits.map((e) => (
              <button key={e.to} type="button" onClick={() => go(e.to, e.x, e.y)} className="tour-exit" style={{ left: `${e.x}%`, top: `${e.y}%` }} data-side={e.x < 12 ? "left" : e.x > 88 ? "right" : undefined}>
                <span aria-hidden="true" className="tour-dot" />
                <span className="tour-name">
                  <span className="sr-only">{t.goTo} </span>
                  {e.view === "closer" ? t.closer : nameOf(e.to)}
                </span>
              </button>
            ))}
          </div>
        </div>
        {leaving && (
          <div key={leaving.key} aria-hidden="true" className="tour-frame tour-leaving" onAnimationEnd={() => setLeaving(null)}>
            <div className="tour-scene" style={{ ...scene(leaving.ratio), ...(leaving.shift === null ? {} : { marginLeft: -leaving.shift }) }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={leaving.src} alt="" className="tour-walk absolute inset-0 h-full w-full object-cover" style={{ transformOrigin: `${leaving.x}% ${leaving.y}%` }} />
            </div>
          </div>
        )}
      </div>

      <div className="mx-auto grid w-full max-w-[1480px] gap-x-12 gap-y-10 px-gutter pt-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[0.8125rem] text-ivory/70">
            <span className="hidden md:inline">{t.hint}</span>
            <span className="md:hidden">{t.hintTouch}</span>
          </p>
          <div className="mt-6 flex flex-wrap items-start justify-between gap-x-8 gap-y-4" aria-live="polite">
            <div className="max-w-xl">
              <h3 ref={heading} tabIndex={-1} className="display text-h3 outline-none">
                {nameOf(at)}
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-ivory/80 md:min-h-[4.9rem]">{zone?.text}</p>
            </div>
            <button
              type="button"
              aria-pressed={isKept}
              onClick={() => setKept((k) => (isKept ? k.filter((x) => x !== stop.zone) : [...k, stop.zone]))}
              className={`border px-5 py-3 text-[0.875rem] transition-colors ${isKept ? "border-ivory bg-ivory text-charcoal" : "border-ivory/60 hover:bg-ivory hover:text-charcoal"}`}
            >
              {isKept ? t.kept : t.keep}
            </button>
          </div>

          <div className="mt-8 border-t border-ivory/20 pt-6">
            {kept.length === 0 ? (
              <p className="text-[0.9375rem] text-ivory/70">{t.basketEmpty}</p>
            ) : (
              <>
                <p className="text-[0.9375rem] text-ivory/70">{t.basket}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {kept.map((k) => (
                    <li key={k}>
                      <button type="button" onClick={() => setKept((l) => l.filter((x) => x !== k))} className="border border-ivory/30 px-3 py-2 text-[0.875rem] hover:border-ivory">
                        {zoneTitle(k)} <span aria-hidden="true">×</span>
                        <span className="sr-only"> {t.remove}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <Link href={`${contact}?path=private&keep=${kept.join(",")}`} className="mt-6 inline-block bg-ivory px-6 py-3.5 text-[0.875rem] font-medium text-charcoal transition-opacity hover:opacity-90">
                  {t.ask}
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden bg-white" style={{ aspectRatio: `${pictures["sr-uebersicht"].width} / ${pictures["sr-uebersicht"].height}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pictures["sr-uebersicht"].src} alt={pictures["sr-uebersicht"].alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <ul aria-label={t.planLabel}>
              {Object.entries(tourStops)
                .filter(([id, s]) => id === s.zone)
                .map(([id, s]) => {
                  const here = stop.zone === s.zone;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => go(id)}
                        aria-current={here ? "location" : undefined}
                        title={zoneTitle(id)}
                        className="tour-pin"
                        data-here={here || undefined}
                        data-seen={seen.includes(s.zone) || undefined}
                        style={{ left: `${(here ? stop : s).plan[0]}%`, top: `${(here ? stop : s).plan[1]}%` }}
                      >
                        <span className="sr-only">{zoneTitle(id)}</span>
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
          <p className="mt-3 text-[0.8125rem] text-ivory/70" aria-live="polite">
            {seen.length === all ? t.done : t.seen(seen.length, all)}
          </p>
        </div>
      </div>
    </div>
  );
}
