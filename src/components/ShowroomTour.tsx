"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { ShowroomZone, Swap } from "@/content/types";
import { TOUR_START, tourClips, tourFilm, tourFull, tourStops, tourText } from "@/content/tour";
import type { Locale } from "@/lib/i18n";
import { KEPT_EVENT, recall, remember, TOUR_KEY } from "@/lib/selection";

export type TourPicture = { src: string; alt: string; width: number; height: number };

type Leaving = { src: string; ratio: number; shift: number | null; x: number; y: number; key: number };
/** A camera move that is on screen; `then` continues with another move. */
type Ride = { clip: string; to: string; toOpen: boolean; key: number; phase: "load" | "play" | "settle"; then?: string };

/** What survives a visit to the enquiry form. */
type Saved = { at: string; open: boolean; seen: string[]; kept: string[]; ended: boolean };

const DWELL = 1900;
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clipUrl = (name: string) => `/videos/rundgang/${name}${window.innerWidth < 900 ? "-s" : ""}.mp4`;

/** Finds the camera move from a room (and state of its wall) to the next one. */
function findRide(at: string, open: boolean, to: string): Omit<Ride, "key" | "phase"> | null {
  const from = (o: boolean) => at + (o ? "+" : "");
  /* Nobody walks through a closed door. */
  if (tourStops[at].open?.swap === "doors" && !open && to !== "library") return { clip: tourClips[`${at}>${at}+`], to: at, toOpen: true, then: to };
  for (const o of [open, !open]) {
    for (const end of ["", "+"]) {
      const clip = tourClips[`${from(o)}>${to}${end}`];
      if (!clip) continue;
      if (o === open) return { clip, to, toOpen: end === "+" };
      const turn = tourClips[`${from(open)}>${from(o)}`];
      if (turn) return { clip: turn, to: at, toOpen: o, then: to };
    }
  }
  return null;
}

/**
 * A walk through the planned showroom. Camera moves lead from room to room;
 * the visitor chooses the way or lets the film run. Rooms without a clip are
 * reached by a zoom. On narrow screens the picture can be swiped sideways.
 */
export function ShowroomTour({ locale, pictures, zones, swaps, contact }: { locale: Locale; pictures: Record<string, TourPicture>; zones: ShowroomZone[]; swaps: Record<"office" | "consultation", Swap>; contact: string }) {
  const t = tourText[locale];
  const [at, setAt] = useState(TOUR_START);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState<string[]>([tourStops[TOUR_START].zone]);
  const [kept, setKept] = useState<string[]>([]);
  const [leaving, setLeaving] = useState<Leaving | null>(null);
  const [ride, setRide] = useState<Ride | null>(null);
  /** Position in the film, null while the visitor walks alone. */
  const [film, setFilm] = useState<number | null>(null);
  const [filmEnded, setFilmEnded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [full, setFull] = useState(false);
  const [canFull, setCanFull] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const look = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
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

  const arrive = useCallback((to: string, toOpen: boolean) => {
    setAt(to);
    setOpen(toOpen);
    setSeen((s) => (s.includes(tourStops[to].zone) ? s : [...s, tourStops[to].zone]));
  }, []);

  /** The former way: zoom towards the point and fade. Also the fallback if a clip cannot play. */
  const zoomTo = useCallback(
    (to: string, x = 50, y = 50) => {
      const shown = open && stop.open ? pictures[stop.open.image] : pic;
      const f = frame.current;
      count.current += 1;
      setLeaving({ src: shown.src, ratio: shown.width / shown.height, shift: f && f.scrollWidth > f.clientWidth ? f.scrollLeft : null, x, y, key: count.current });
      setZoomed(true);
      setRide(null);
      arrive(to, false);
      requestAnimationFrame(() => centre(to));
    },
    [open, stop, pictures, pic, arrive, centre],
  );

  const startRide = useCallback((next: Omit<Ride, "key" | "phase">) => {
    count.current += 1;
    look.current?.style.removeProperty("transform");
    setZoomed(false);
    setRide({ ...next, key: count.current, phase: "load" });
  }, []);

  const go = useCallback(
    (to: string, x?: number, y?: number) => {
      if (to === at || ride) return;
      const next = still() ? null : findRide(at, open, to);
      if (next) startRide(next);
      else zoomTo(to, x, y);
    },
    [at, open, ride, startRide, zoomTo],
  );

  const toggle = useCallback(() => {
    if (ride) return;
    const clip = tourClips[`${at}${open ? "+" : ""}>${at}${open ? "" : "+"}`];
    if (clip && !still()) startRide({ clip, to: at, toOpen: !open });
    else setOpen((v) => !v);
  }, [at, open, ride, startRide]);

  /* If a clip does not start soon, the step happens without it. */
  useEffect(() => {
    if (ride?.phase !== "load") return;
    const id = setTimeout(() => (ride.to === at ? (arrive(at, ride.toOpen), setRide(null)) : zoomTo(ride.to)), 4000);
    return () => clearTimeout(id);
  }, [ride, at, arrive, zoomTo]);

  const onPlaying = () => {
    const v = video.current;
    if (!ride || ride.phase !== "load" || !v) return;
    setRide({ ...ride, phase: "play" });
    if (ride.to !== at) centre(ride.to, (v.duration / v.playbackRate) * 1000);
  };

  const onEnded = () => {
    if (!ride) return;
    arrive(ride.to, ride.toOpen);
    const after = ride.then ? findRide(ride.to, ride.toOpen, ride.then) : null;
    if (after) startRide(after);
    else if (ride.then) zoomTo(ride.then);
    else setRide({ ...ride, phase: "settle" });
  };

  useEffect(() => {
    if (ride?.phase !== "settle") return;
    const id = setTimeout(() => setRide(null), 350);
    return () => clearTimeout(id);
  }, [ride]);

  /* The film takes the next step once the current one has come to rest. */
  useEffect(() => {
    if (film === null || ride || leaving) return;
    const id = setTimeout(() => {
      const next = tourFilm[film + 1];
      if (!next) {
        setFilm(null);
        setFilmEnded(true);
        return;
      }
      setFilm(film + 1);
      if (next === "+") toggle();
      else go(next);
    }, film === 0 ? 500 : DWELL);
    return () => clearTimeout(id);
  }, [film, ride, leaving, go, toggle]);

  /* The next clip of the film is fetched while the current one is on screen. */
  useEffect(() => {
    if (film === null || film + 2 >= tourFilm.length) return;
    const ctl = new AbortController();
    const state = (i: number): string => (tourFilm[i] === "+" ? `${tourFilm[i - 1]}+` : tourFilm[i]);
    const names = [film, film + 1].map((i) => (i + 1 < tourFilm.length ? tourClips[`${state(i)}>${state(i + 1)}`] : null));
    names.forEach((n) => n && fetch(clipUrl(n), { signal: ctl.signal }).then((r) => r.blob()).catch(() => undefined));
    return () => ctl.abort();
  }, [film]);

  const inFilm = tourFilm.indexOf(at);
  const canResume = !filmEnded && inFilm > 0 && inFilm < tourFilm.length - 1;
  const playFilm = () => {
    if (film !== null) {
      setFilm(null);
      return;
    }
    if (ride) return;
    /* The whole player should be on screen, below the fixed header. */
    const box = player.current?.getBoundingClientRect();
    if (box && !document.fullscreenElement && (box.top < 64 || box.bottom > window.innerHeight)) {
      window.scrollBy({ top: box.top - Math.max(72, (window.innerHeight - box.height + 72) / 2), behavior: still() ? "auto" : "smooth" });
    }
    setFilmEnded(false);
    if (canResume) setFilm(open && tourFilm[inFilm + 1] === "+" ? inFilm + 1 : inFilm);
    else {
      if (at !== TOUR_START) zoomTo(TOUR_START);
      setFilm(0);
    }
  };
  /** Any step of one's own takes over from the film. */
  const own = (f: () => void) => () => {
    setFilm(null);
    f();
  };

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
      setFilmEnded(Boolean(s.ended));
    }
    setRestored(true);
    requestAnimationFrame(() => centre(there));
  }, [centre]);

  useEffect(() => {
    if (!restored) return;
    remember(TOUR_KEY, { at, open, seen, kept, ended: filmEnded } satisfies Saved);
    window.dispatchEvent(new Event(KEPT_EVENT));
  }, [restored, at, open, seen, kept, filmEnded]);

  /* With a mouse the picture follows a little, as if turning the head. */
  const onLook = (e: PointerEvent) => {
    const l = look.current;
    if (!l || e.pointerType !== "mouse" || ride || film !== null || still()) return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    l.style.transform = `scale(1.05) translate(${-x * 3.6}%, ${-y * 2.6}%)`;
  };

  const scene = (ratio: number) => ({ "--r": ratio, "--z": ratio > 1 ? 1.35 : 1 }) as CSSProperties;
  const moving = ride !== null && ride.phase !== "settle";
  /* The tour shows widescreen frames; this is the uncropped original of the view. */
  const shownId = open && stop.open ? stop.open.image : stop.image;
  const original = pictures[tourFull[shownId] ?? shownId];

  return (
    <div className="text-ivory">
      <div ref={player} className="tour-player">
        <div className="relative isolate overflow-hidden" onPointerMove={onLook} onPointerLeave={() => look.current?.style.removeProperty("transform")}>
          {/* Soft backdrop, visible only beside narrow pictures */}
          <div aria-hidden="true" className="tour-backdrop" style={{ backgroundImage: `url(${pic.src})` }} />
          <div ref={frame} className="tour-frame">
            <div className="tour-scene" style={scene(pic.width / pic.height)}>
              <div ref={look} className="tour-look">
                <div key={at} className={`absolute inset-0 ${zoomed ? "tour-arrive" : ""} ${film !== null && !ride ? "tour-drift" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pic.src} alt={open ? "" : pic.alt} draggable={false} className="absolute inset-0 h-full w-full select-none object-cover" />
                  {stop.open && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={pictures[stop.open.image].src}
                      alt={open ? pictures[stop.open.image].alt : ""}
                      draggable={false}
                      className={`absolute inset-0 h-full w-full select-none object-cover ${ride ? "" : "transition-opacity duration-700 motion-reduce:transition-none"} ${open ? "opacity-100" : "opacity-0"}`}
                    />
                  )}
                </div>
                {ride && (
                  <video
                    key={ride.key}
                    ref={video}
                    src={clipUrl(ride.clip)}
                    muted
                    playsInline
                    autoPlay
                    preload="auto"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="tour-video"
                    data-phase={ride.phase}
                    onLoadedMetadata={(e) => {
                      e.currentTarget.playbackRate = film === null ? 1.35 : 1.1;
                    }}
                    onPlaying={onPlaying}
                    onEnded={onEnded}
                    onError={() => (ride.to === at ? (arrive(at, ride.toOpen), setRide(null)) : zoomTo(ride.to))}
                  />
                )}
                <div className="tour-points" data-hidden={moving || film !== null || undefined}>
                  {stop.open && (
                    <button type="button" onClick={own(toggle)} className="tour-touch" style={{ left: `${stop.open.x}%`, top: `${stop.open.y}%` }}>
                      {open ? wall?.close : wall?.open}
                    </button>
                  )}
                  {stop.exits.map((e) => (
                    <button key={e.to} type="button" onClick={own(() => go(e.to, e.x, e.y))} className="tour-exit" style={{ left: `${e.x}%`, top: `${e.y}%` }} data-side={e.x < 12 ? "left" : e.x > 88 ? "right" : undefined}>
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
          {film !== null && (
            <p key={at} aria-hidden="true" className="tour-title display" data-hidden={moving || undefined}>
              {nameOf(at)}
            </p>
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
          <button type="button" onClick={playFilm} className="tour-play">
            <span aria-hidden="true" className={film !== null ? "tour-icon-pause" : "tour-icon-play"} />
            {film !== null ? t.film.pause : filmEnded ? t.film.again : canResume ? t.film.resume : t.film.start}
          </button>
          <div className="tour-progress" role="progressbar" aria-label={t.film.label} aria-valuemin={0} aria-valuemax={tourFilm.length - 1} aria-valuenow={film ?? (filmEnded ? tourFilm.length - 1 : 0)}>
            {tourFilm.slice(1).map((_, i) => (
              <span key={i} data-done={(filmEnded || (film !== null && i < film)) || undefined} />
            ))}
          </div>
          <button
            type="button"
            className="tour-full"
            disabled={moving}
            onClick={() => {
              setFilm(null);
              whole.current?.showModal();
            }}
          >
            {t.whole.open}
          </button>
          {canFull && (
            <button type="button" onClick={() => (full ? document.exitFullscreen() : player.current?.requestFullscreen())} className="tour-full">
              {full ? t.film.exitFull : t.film.full}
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
                        onClick={own(() => go(id))}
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
