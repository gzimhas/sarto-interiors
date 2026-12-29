"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { ShowroomZone, Swap } from "@/content/types";
import { materialsOf } from "@/content/materials";
import { TOUR_START, tourFull, tourStops, tourText } from "@/content/tour";
import type { Locale } from "@/lib/i18n";
import { KEPT_EVENT, recall, remember, TOUR_KEY } from "@/lib/selection";

export type TourPicture = { src: string; alt: string; width: number; height: number };

type Leaving = { src: string; ratio: number; shift: number | null; x: number; y: number; key: number };
/** What survives a visit to the enquiry form. */
type Saved = { at: string; open: boolean; seen: string[]; kept: string[] };

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** How far a material is enlarged. */
const ZOOM = 2.3;

/**
 * A walk through the planned showroom. The visitor chooses the way, opens the
 * cabinet walls and looks at the materials up close. On narrow screens the
 * picture can be swiped sideways.
 */
export function ShowroomTour({ locale, pictures, zones, swaps, contact, fronts }: { locale: Locale; pictures: Record<string, TourPicture>; zones: ShowroomZone[]; swaps: Record<"office" | "consultation", Swap>; contact: string; fronts: string }) {
  const t = tourText[locale];
  const [at, setAt] = useState(TOUR_START);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState<string[]>([tourStops[TOUR_START].zone]);
  const [kept, setKept] = useState<string[]>([]);
  const [leaving, setLeaving] = useState<Leaving | null>(null);
  /** Material points instead of doorways. */
  const [marks, setMarks] = useState(false);
  /** Material shown up close, null while the whole room is on screen. */
  const [near, setNear] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [full, setFull] = useState(false);
  const [canFull, setCanFull] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const look = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const count = useRef(0);
  const whole = useRef<HTMLDialogElement>(null);
  const [restored, setRestored] = useState(false);

  const stop = tourStops[at];
  const pic = pictures[stop.image];
  const zoneTitle = (id: string) => zones.find((z) => z.id === id)?.title ?? id;
  const nameOf = (id: string) => t.views[id] ?? zoneTitle(tourStops[id].zone);
  const zone = zones.find((z) => z.id === stop.zone);
  const all = new Set(Object.values(tourStops).map((s) => s.zone)).size;
  const wall = stop.open && (stop.open.swap === "doors" ? t.doors : swaps[stop.open.swap]);
  const isKept = kept.includes(stop.zone);
  const shownId = open && stop.open ? stop.open.image : stop.image;
  const materials = materialsOf(shownId, locale);
  const material = near === null ? undefined : materials[near];

  /* Neighbouring rooms are fetched early, so a step never shows an empty frame. */
  useEffect(() => {
    const next = [...stop.exits.map((e) => tourStops[e.to].image), ...(stop.open ? [stop.open.image] : [])];
    next.forEach((id) => {
      const i = new window.Image();
      i.src = pictures[id].src;
    });
  }, [stop, pictures]);

  const centre = useCallback((id: string, ms = 0) => {
    const f = frame.current;
    if (!f) return;
    const from = f.scrollLeft;
    const goal = (f.scrollWidth - f.clientWidth) * (tourStops[id].focus ?? 0.5);
    if (!ms || Math.abs(goal - from) < 2) {
      f.scrollLeft = goal;
      return;
    }
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      f.scrollLeft = from + (goal - from) * (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  const go = useCallback(
    (to: string, x = 50, y = 50) => {
      if (to === at) return;
      const shown = open && stop.open ? pictures[stop.open.image] : pic;
      const f = frame.current;
      count.current += 1;
      setLeaving({ src: shown.src, ratio: shown.width / shown.height, shift: f && f.scrollWidth > f.clientWidth ? f.scrollLeft : null, x, y, key: count.current });
      setZoomed(true);
      setNear(null);
      setAt(to);
      setOpen(false);
      setSeen((s) => (s.includes(tourStops[to].zone) ? s : [...s, tourStops[to].zone]));
      requestAnimationFrame(() => centre(to));
    },
    [at, open, stop, pictures, pic, centre],
  );

  const toggle = useCallback(() => {
    setNear(null);
    setOpen((v) => !v);
  }, []);

  /** Brings the player into view, below the fixed header. */
  const reveal = () => {
    const box = player.current?.getBoundingClientRect();
    if (box && !document.fullscreenElement && (box.top < 64 || box.top > window.innerHeight * 0.4)) {
      window.scrollBy({ top: box.top - 72, behavior: still() ? "auto" : "smooth" });
    }
  };

  /* The chosen material is enlarged and moved to the middle, never past the edge of the picture. */
  useEffect(() => {
    const place = () => {
      const l = look.current;
      const f = frame.current;
      const s = l?.parentElement;
      if (!l || !f || !s) return;
      if (!material) {
        l.style.removeProperty("transform");
        return;
      }
      const view = f.getBoundingClientRect();
      const box = s.getBoundingClientRect();
      const move = (point: number, from: number, size: number, viewFrom: number, viewSize: number, aim: number) => {
        const wish = viewFrom + viewSize * aim - from - point * size * ZOOM;
        const low = viewFrom + viewSize - from - size * ZOOM;
        const high = viewFrom - from;
        return low > high ? (low + high) / 2 : Math.min(high, Math.max(low, wish));
      };
      const x = move(material.x / 100, box.left, box.width, view.left, view.width, 0.5);
      const y = move(material.y / 100, box.top, box.height, view.top, view.height, view.width < 640 ? 0.28 : 0.42);
      l.style.transform = `translate(${x}px, ${y}px) scale(${ZOOM})`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [material]);

  useEffect(() => {
    if (near === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNear(null);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [near]);

  useEffect(() => {
    setCanFull(Boolean(document.fullscreenEnabled));
    const on = () => {
      setFull(document.fullscreenElement === player.current);
      requestAnimationFrame(() => centre(at));
    };
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, [at, centre]);

  /* Coming back from the enquiry form: same room, same selection, same progress. */
  useEffect(() => {
    const s = recall<Saved>(TOUR_KEY);
    const known = new Set(Object.values(tourStops).map((x) => x.zone));
    const there = s && Object.hasOwn(tourStops, s.at) ? s.at : TOUR_START;
    if (s && there === s.at) {
      setAt(s.at);
      setOpen(Boolean(s.open && tourStops[s.at].open));
      setSeen((s.seen ?? []).filter((z) => known.has(z)));
      setKept((s.kept ?? []).filter((z) => known.has(z)));
    }
    setRestored(true);
    requestAnimationFrame(() => centre(there));
  }, [centre]);

  useEffect(() => {
    if (!restored) return;
    remember(TOUR_KEY, { at, open, seen, kept } satisfies Saved);
    window.dispatchEvent(new Event(KEPT_EVENT));
  }, [restored, at, open, seen, kept]);

  /* With a mouse the picture follows a little, as if turning the head. */
  const onLook = (e: PointerEvent) => {
    const l = look.current;
    if (!l || e.pointerType !== "mouse" || near !== null || still()) return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    l.style.transform = `translate(${-2.5 - x * 3.6}%, ${-2.5 - y * 2.6}%) scale(1.05)`;
  };

  const scene = (ratio: number) => ({ "--r": ratio, "--z": ratio > 1 ? 1.35 : 1 }) as CSSProperties;
  /* The tour shows widescreen frames; this is the uncropped original of the view. */
  const shown = pictures[shownId];
  /** A close cut of the picture around the material. */
  const swatch = (x: number, y: number): CSSProperties => {
    const across = 14;
    const down = (across * shown.height) / shown.width;
    const at = (p: number, k: number) => `${Math.min(100, Math.max(0, (((p / 100) * k - 0.5) / (k - 1)) * 100))}%`;
    return { backgroundImage: `url(${shown.src})`, backgroundSize: `${across * 100}% ${down * 100}%`, backgroundPosition: `${at(x, across)} ${at(y, down)}` };
  };
  const original = pictures[tourFull[shownId] ?? shownId];

  return (
    <div className="text-ivory">
      <div ref={player} className="tour-player">
        <div className="relative isolate overflow-hidden" onPointerMove={onLook} onPointerLeave={() => near === null && look.current?.style.removeProperty("transform")}>
          {/* Soft backdrop, visible only beside narrow pictures */}
          <div aria-hidden="true" className="tour-backdrop" style={{ backgroundImage: `url(${pic.src})` }} />
          <div ref={frame} className="tour-frame" data-near={near !== null || undefined}>
            <div className="tour-scene" style={scene(pic.width / pic.height)}>
              <div ref={look} className="tour-look">
                <div key={at} className={`absolute inset-0 ${zoomed ? "tour-arrive" : ""}`}>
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
                </div>
                <div className="tour-points" data-hidden={near !== null || undefined}>
                  {stop.open && (
                    <button type="button" onClick={toggle} className="tour-touch" style={{ left: `${stop.open.x}%`, top: `${stop.open.y}%` }}>
                      {open ? wall?.close : wall?.open}
                    </button>
                  )}
                  {marks && materials.length > 0
                    ? materials.map((m, i) => (
                        <button key={m.part + m.name} type="button" onClick={() => setNear(i)} className="tour-mark" style={{ left: `${m.x}%`, "--y": `${m.y}%` } as CSSProperties}>
                          <span aria-hidden="true">{i + 1}</span>
                          <span className="sr-only">
                            {m.part}: {m.name}
                          </span>
                        </button>
                      ))
                    : stop.exits.map((e) => (
                        <button key={e.to} type="button" onClick={() => go(e.to, e.x, e.y)} className="tour-exit" style={{ left: `${e.x}%`, top: `${e.y}%` }} data-side={e.x < 12 ? "left" : e.x > 88 ? "right" : undefined}>
                          <span aria-hidden="true" className="tour-dot" />
                          <span className="tour-name">
                            <span className="sr-only">{t.goTo} </span>
                            {nameOf(e.to)}
                          </span>
                        </button>
                      ))}
                </div>
              </div>
            </div>
          </div>
          {material && (
            <div className="tour-card" role="group" aria-label={material.part}>
              <div aria-live="polite">
                <p className="tour-card-part">{material.part}</p>
                <p className="display tour-card-name">{material.name}</p>
                <p className="tour-card-note">{material.note}</p>
              </div>
              <div className="tour-card-nav">
                <button type="button" onClick={() => setNear(((near ?? 0) + materials.length - 1) % materials.length)}>
                  {t.materials.previous}
                </button>
                <button type="button" onClick={() => setNear(((near ?? 0) + 1) % materials.length)}>
                  {t.materials.next}
                </button>
                <button type="button" onClick={() => setNear(null)}>
                  {t.materials.close}
                </button>
              </div>
            </div>
          )}
          {leaving && (
            <div key={leaving.key} aria-hidden="true" className="tour-frame tour-leaving" onAnimationEnd={() => setLeaving(null)}>
              <div className="tour-scene" style={{ ...scene(leaving.ratio), ...(leaving.shift === null ? {} : { marginLeft: -leaving.shift }) }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={leaving.src} alt="" className="tour-walk absolute inset-0 h-full w-full object-cover" style={{ transformOrigin: `${leaving.x}% ${leaving.y}%` }} />
              </div>
            </div>
          )}
        </div>

        {/* Player bar */}
        <div className="tour-bar">
          <button
            type="button"
            className="tour-play"
            aria-pressed={marks}
            disabled={materials.length === 0}
            onClick={() => {
              setNear(null);
              setMarks((v) => !v);
            }}
          >
            {marks ? t.materials.hide : t.materials.show}
          </button>
          <span className="flex-1" />
          <button
            type="button"
            className="tour-full"
            onClick={() => whole.current?.showModal()}
          >
            {t.whole.open}
          </button>
          {canFull && (
            <button type="button" onClick={() => (full ? document.exitFullscreen() : player.current?.requestFullscreen())} className="tour-full">
              {full ? t.screen.exit : t.screen.full}
            </button>
          )}
        </div>

        {/* Whole picture: the original file, fitted and never cropped */}
        <dialog ref={whole} className="tour-whole" aria-label={`${t.whole.open}: ${nameOf(at)}`} onClick={() => whole.current?.close()}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={original.src} alt={original.alt} width={original.width} height={original.height} loading="lazy" />
          <div>
            <span className="display">{nameOf(at)}</span>
            <button type="button" className="tour-play">
              {t.whole.close}
            </button>
          </div>
        </dialog>
      </div>

      <div className="mx-auto grid w-full max-w-[1480px] gap-x-12 gap-y-10 px-gutter pt-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[0.8125rem] text-ivory/70">
            {marks && materials.length > 0 ? (
              t.materials.points
            ) : (
              <>
                <span className="hidden md:inline">{t.hint}</span>
                <span className="md:hidden">{t.hintTouch}</span>
              </>
            )}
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

          {materials.length > 0 && (
            <div className="mt-8 border-t border-ivory/20 pt-6">
              <h4 className="text-[1.0625rem] font-medium">{t.materials.title}</h4>
              <p className="mt-1 text-[0.875rem] text-ivory/70">{t.materials.hint}</p>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {materials.map((m, i) => (
                  <li key={m.part + m.name}>
                    <button
                      type="button"
                      className="tour-material"
                      aria-pressed={near === i}
                      onClick={() => {
                        setNear(i);
                        reveal();
                      }}
                    >
                      <span aria-hidden="true" className="tour-swatch" style={swatch(m.x, m.y)} />
                      <span>
                        <span className="block text-[0.8125rem] text-ivory/70">
                          {i + 1}. {m.part}
                        </span>
                        <span className="block text-[1rem]">{m.name}</span>
                        <span className="block text-[0.875rem] text-ivory/70">{m.note}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[1rem] leading-relaxed">
                {t.materials.range}{" "}
                <Link href={fronts} className="underline underline-offset-4">
                  {t.materials.compare}
                </Link>
              </p>
              <p className="mt-4 text-[0.8125rem] leading-relaxed text-ivory/70">{t.materials.status}</p>
            </div>
          )}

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
