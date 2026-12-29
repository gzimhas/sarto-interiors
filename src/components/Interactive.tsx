"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dictionary, Swap } from "@/content/types";
import { recall, remember, VARIANT_KEY } from "@/lib/selection";

type Pic = { src: string; alt: string };

const fade = "object-cover transition-opacity duration-700 ease-editorial motion-reduce:transition-none";
const button =
  "border px-5 py-3 text-[0.8125rem] tracking-[0.04em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4";

/** Two pictures from the same position. Only the visible one is announced. */
function Stage({ a, b, second, ratio, sizes }: { a: Pic; b: Pic; second: boolean; ratio: string; sizes: string }) {
  return (
    <div className="relative w-full overflow-hidden bg-cocoa-soft" style={{ aspectRatio: ratio }}>
      <Image src={a.src} alt={second ? "" : a.alt} aria-hidden={second} fill sizes={sizes} className={fade} />
      <Image src={b.src} alt={second ? b.alt : ""} aria-hidden={!second} fill sizes={sizes} className={`${fade} ${second ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}

/** «Wo ist die Kaffeemaschine?»: one button opens and closes the cabinet wall. */
export function SwapView({ t, closed, open, ratio, sizes, dark = false }: { t: Swap; closed: Pic; open: Pic; ratio: string; sizes: string; dark?: boolean }) {
  const [on, setOn] = useState(false);
  return (
    <div>
      {/* The picture is a second, pointer-only way to press the same button. */}
      <div onClick={() => setOn((v) => !v)} className="cursor-pointer">
        <Stage a={closed} b={open} second={on} ratio={ratio} sizes={sizes} />
      </div>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        className={`${button} mt-5 ${dark ? "border-ivory/60 hover:bg-ivory hover:text-charcoal" : "border-charcoal hover:bg-charcoal hover:text-ivory"}`}
      >
        {on ? t.close : t.open}
      </button>
    </div>
  );
}

function Tabs({ label, tabs, value, onChange }: { label: string; tabs: string[]; value: number; onChange: (i: number) => void }) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 border border-charcoal/40 sm:inline-grid">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          type="button"
          aria-pressed={value === i}
          onClick={() => onChange(i)}
          className={`px-5 py-3 text-[0.875rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${value === i ? "bg-charcoal text-ivory" : "hover:bg-charcoal/5"}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

/** Marker positions in percent of the room picture (1671 x 941, shown uncropped). */
const SPOTS: Record<string, { x: number; y: number }> = {
  tap: { x: 6.2, y: 67 },
  wall: { x: 35, y: 52 },
  floor: { x: 46, y: 95 },
};

/** «Ein Badmöbel. Oder das ganze Bad.» */
export function BathSwitch({ t, piece, room, contact, heading = "h2" }: { t: Dictionary["home"]["bath"]; piece: Pic; room: Pic; contact: string; heading?: "h2" | "h3" }) {
  const [view, setView] = useState(0);
  const [part, setPart] = useState(0);
  const whole = view === 1;
  const s = whole ? t.room : t.piece;
  const H = heading;
  return (
    <div>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <H className="max-w-[16ch] text-h2">{t.headline}</H>
        <Tabs label={t.switchLabel} tabs={[t.piece.tab, t.room.tab]} value={view} onChange={setView} />
      </div>
      <div className="relative">
        <Stage a={piece} b={room} second={whole} ratio="1671 / 941" sizes="(min-width:1480px) 1400px, 100vw" />
        {whole && (
          <span
            aria-hidden="true"
            className="absolute z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ivory bg-walnut shadow-[0_0_0_4px_rgba(32,25,21,0.35)] transition-[left,top] duration-500 ease-editorial motion-reduce:transition-none"
            style={{ left: `${SPOTS[t.parts[part].key].x}%`, top: `${SPOTS[t.parts[part].key].y}%` }}
          />
        )}
      </div>
      <p className="mt-3 text-[0.75rem] text-charcoal/70">{t.caption}</p>
      <div className="mt-10 grid gap-10 md:grid-cols-12" aria-live="polite">
        <div className="md:col-span-6">
          <p className="max-w-xl text-[1.0625rem] leading-relaxed text-charcoal/85">{s.text}</p>
          <Link href={`${contact}?path=private&topic=bathrooms&need=${whole ? "outfit" : "furniture"}`} className={`${button} mt-8 inline-block border-charcoal bg-charcoal text-ivory hover:bg-cocoa`}>
            {s.cta}
          </Link>
        </div>
        {whole && (
          <div className="md:col-span-5 md:col-start-8">
            <p className="eyebrow text-charcoal/70">{t.partsLabel}</p>
            <ul className="mt-4 border-t border-charcoal/20">
              {t.parts.map((p, i) => (
                <li key={p.key} className="border-b border-charcoal/20">
                  <button type="button" aria-pressed={part === i} onClick={() => setPart(i)} className="flex w-full items-baseline gap-4 py-4 text-left">
                    <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full border border-walnut ${part === i ? "bg-walnut" : ""}`} />
                    <span>
                      <span className="block text-[1rem] font-medium">{p.title}</span>
                      <span className="mt-1 block text-[0.9375rem] text-charcoal/75">{p.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/** Same elevation, two specifications. The drawing is schematic, so nothing is passed off as built work. */
export function VariantCompare({ t, contact }: { t: Dictionary["developers"]["variants"]; contact: string }) {
  const [v, setV] = useState(0);
  /* Coming back from the form, the chosen variant is still the chosen one. */
  useEffect(() => {
    if (recall<number>(VARIANT_KEY) === 1) setV(1);
  }, []);
  const choose = (i: number) => {
    setV(i);
    remember(VARIANT_KEY, i);
  };
  const o = t.options[v];
  const b = v === 1;
  const top = b ? 14 : 6;
  const line = b ? "#2a1c13" : "#28211d";
  const paint = { transition: "fill 500ms ease" };
  const door = (x: number, y: number, w: number, h: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} fill={b ? "#6b4a35" : "#e6dfd3"} style={paint} />
      <rect x={x} y={y} width={w} height={h} fill="url(#grain)" opacity={b ? 1 : 0} style={{ transition: "opacity 500ms ease" }} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={line} strokeWidth="1.2" />
    </g>
  );
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <svg viewBox="0 0 720 400" role="img" aria-label={`${t.drawing}. ${o.name}: ${o.rows.join(", ")}`} className="block w-full border border-charcoal/15 bg-ivory">
          <defs>
            <pattern id="grain" width="9" height="400" patternUnits="userSpaceOnUse">
              <path d="M2 0V400M6.5 0V400" stroke="#4f3524" strokeWidth="0.9" opacity="0.55" />
            </pattern>
          </defs>
          {/* tall units */}
          {door(40, 60, 90, 280)}
          {door(130, 60, 90, 60)}
          {door(130, 240, 90, 100)}
          <rect x="130" y="120" width="90" height="120" fill="#2b2725" stroke={line} strokeWidth="1.2" />
          <rect x="142" y="136" width="66" height="40" fill="#3d3835" />
          <rect x="142" y="188" width="66" height="40" fill="#3d3835" />
          {/* wall units */}
          {[220, 335, 450, 565].map((x) => door(x, 60, 115, 90))}
          {/* splashback */}
          <rect x="220" y="150" width="460" height="82" fill={b ? "#d8cbb8" : "#f1ede6"} style={paint} />
          {b && <path d="M232 226C300 190 330 214 392 176S520 206 668 158M430 230C490 206 560 222 640 196" fill="none" stroke="#a8957c" strokeWidth="1.4" />}
          {/* tap */}
          <path d="M392 232V196q0-14 14-14t14 14v6" fill="none" stroke="#28211d" strokeWidth="3" />
          {/* worktop */}
          <rect x="220" y={246 - top} width="460" height={top} fill={b ? "#cdbda6" : "#28211d"} stroke={line} strokeWidth="0.8" style={paint} />
          {/* base units */}
          {[220, 335, 450, 565].map((x) => door(x, 246, 115, 94))}
          {[335, 450].map((x) => (
            <path key={x} d={`M${x} 293h115`} stroke={line} strokeWidth="1.2" />
          ))}
          <rect x="48" y="340" width="624" height="14" fill="#28211d" />
          <path d="M0 354H720" stroke="#28211d" strokeWidth="1" />
          <path d="M40 376H680M40 370v12M220 370v12M680 370v12" stroke="#28211d" strokeWidth="1" />
        </svg>
        <p className="mt-3 text-[0.75rem] text-charcoal/70">{t.note}</p>
      </div>
      <div className="lg:col-span-5">
        <Tabs label={t.switchLabel} tabs={t.options.map((x) => x.tab)} value={v} onChange={choose} />
        <div aria-live="polite">
          <h3 className="display mt-8 text-h3">{o.name}</h3>
          <p className="eyebrow mt-6 text-charcoal/70">{t.changesLabel}</p>
          <dl className="mt-3 border-t border-charcoal/20 text-[0.9375rem]">
            {t.changes.map((c, i) => (
              <div key={c} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-charcoal/20 py-3">
                <dt className="text-charcoal/70">{c}</dt>
                <dd>{o.rows[i]}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-charcoal/20 py-3">
              <dt className="text-charcoal/70">{t.priceLabel}</dt>
              <dd className="font-medium">{o.price}</dd>
            </div>
          </dl>
        </div>
        <p className="eyebrow mt-8 text-charcoal/70">{t.sameLabel}</p>
        <ul className="mt-3 space-y-1.5 text-[0.9375rem] text-charcoal/80">
          {t.same.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <Link href={`${contact}?path=developer&topic=kitchens&need=furniture&variant=${b ? "b" : "a"}`} className={`${button} mt-8 inline-block border-charcoal bg-charcoal text-ivory hover:bg-cocoa`}>
          {t.cta}
        </Link>
      </div>
    </div>
  );
}
