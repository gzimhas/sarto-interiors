"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Step = { title: string; text: string };
type Labels = { eq: string; height: string; joint: string; plinth: string };

type Props = {
  headline: string;
  intro: string;
  steps: Step[];
  caption: string;
  photo: { src: string; alt: string };
  labels: Labels;
};

/**
 * «Vom Strich zur Fuge»: the elevation of a wardrobe wall draws itself while the
 * section scrolls, then the photograph of the finished piece appears beneath it.
 * Every line sits on a joint of the photograph.
 *
 * Geometry in the photograph's own pixels (efh-wall.jpg, 1600 x 1200), measured
 * from the image. The lines are traced from the finished piece; replace them with
 * the original shop drawing once Limani supplies it.
 *
 * Without JavaScript or with reduced motion the section is a still: photograph
 * with the lines laid over it.
 */
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function LineToJoint({ headline, intro, steps, caption, photo, labels }: Props) {
  const scene = useRef<HTMLElement | null>(null);
  const stage = useRef<HTMLDivElement | null>(null);
  const [animated, setAnimated] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    setAnimated(true);

    let frame = 0;
    const update = () => {
      frame = 0;
      const el = scene.current;
      const st = stage.current;
      if (!el || !st) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? clamp(-r.top / total) : 1;
      const set = (k: string, v: number) => st.style.setProperty(k, v.toFixed(4));
      set("--dash-a", 1 - clamp(p / 0.2));
      set("--dash-b", 1 - clamp((p - 0.12) / 0.2));
      set("--dash-c", 1 - clamp((p - 0.22) / 0.16));
      set("--annot", clamp((p - 0.26) / 0.1) * (1 - clamp((p - 0.5) / 0.08)));
      set("--photo", clamp((p - 0.48) / 0.22));
      set("--lines", 1 - clamp((p - 0.8) / 0.12));
      set("--cap", clamp((p - 0.82) / 0.1));
      setStep(p < 0.3 ? 0 : p < 0.62 ? 1 : 2);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Still state: photograph with the drawing laid over it.
  const still = {
    "--dash-a": 0,
    "--dash-b": 0,
    "--dash-c": 0,
    "--annot": 0,
    "--photo": 1,
    "--lines": 0.7,
    "--cap": 1,
  } as CSSProperties;

  const stroke = (group: "a" | "b" | "c") =>
    ({ strokeDasharray: "1 1", strokeDashoffset: `var(--dash-${group})` }) as CSSProperties;

  return (
    <section
      ref={scene}
      className={`relative bg-cocoa text-ivory ${animated ? "h-[260vh] md:h-[300vh]" : ""}`}
      aria-labelledby="joint-title"
    >
      <div
        ref={stage}
        style={animated ? undefined : still}
        className={`${animated ? "sticky top-0 min-h-[100svh]" : "py-section"} flex items-center`}
      >
        <div className="mx-auto grid w-full max-w-[1480px] gap-8 px-gutter py-10 md:grid-cols-12 md:items-center md:gap-x-8">
          <div className="md:col-span-4">
            <h2 id="joint-title" className="text-h2">
              {headline}
            </h2>
            <p className="mt-6 hidden max-w-sm text-[1rem] text-ivory/70 md:block">{intro}</p>
            <ol className="mt-10 hidden space-y-6 md:block">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`border-l pl-5 transition-[opacity,border-color] duration-500 ${
                    !animated || step === i ? "border-taupe opacity-100" : "border-ivory/15 opacity-40"
                  }`}
                >
                  <p className="display text-[1.5rem] leading-tight">{s.title}</p>
                  <p className="mt-1 max-w-xs text-[0.9375rem] text-ivory/70">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure className="md:col-span-8">
            <div className="relative w-full overflow-hidden bg-cocoa-soft" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width:768px) 62vw, 100vw"
                className="object-cover"
                style={{ opacity: "var(--photo)" }}
              />
              <svg
                viewBox="0 0 1600 1200"
                className="joint-scene absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <g stroke="var(--color-taupe)" strokeWidth="1.25" style={{ opacity: "var(--lines)" }}>
                  {/* A: carcass outline and side panel */}
                  <path pathLength={1} style={stroke("a")} d="M63 177 L1105 172 L1110 1172 L74 1172 Z" />
                  <path pathLength={1} style={stroke("a")} d="M92.5 177 L102 1137" />
                  {/* B: door joints */}
                  <path pathLength={1} style={stroke("b")} d="M245.5 176 L251.6 1137" />
                  <path pathLength={1} style={stroke("b")} d="M460.6 175 L464.3 1137" />
                  <path pathLength={1} style={stroke("b")} d="M672.4 174 L678.6 1137" />
                  <path pathLength={1} style={stroke("b")} d="M885.2 173 L893.8 1137" />
                  {/* C: plinth, recessed door, return panel */}
                  <path pathLength={1} style={stroke("c")} d="M102 1137 L1109.5 1136" />
                  <path pathLength={1} style={stroke("c")} d="M1117 250 L1322 250 L1322 1052 L1117 1052" />
                  <path pathLength={1} style={stroke("c")} d="M1324 217 L1406 217 L1406 1082 L1324 1082 Z" />
                  <path pathLength={1} style={stroke("c")} d="M1360 217 L1360 1082" />
                </g>

                {/* Dimensions and notes: only while the drawing stands alone. */}
                <g
                  className="max-md:hidden"
                  stroke="var(--color-taupe)"
                  strokeWidth="1"
                  fill="var(--color-ivory)"
                  style={{ opacity: "var(--annot)" }}
                >
                  <path d="M63 118 L1105 118" />
                  {[63, 92.5, 245.5, 460.6, 672.4, 885.2, 1105].map((x) => (
                    <g key={x}>
                      <path d={`M${x} 104 L${x} 160`} strokeOpacity="0.5" />
                      <path d={`M${x - 9} ${127} L${x + 9} ${109}`} />
                    </g>
                  ))}
                  <g stroke="none" fontFamily="var(--font-sans)" fontSize="24" letterSpacing="1.5" textAnchor="middle" fillOpacity="0.75">
                    <text x="353" y="98">{labels.eq}</text>
                    <text x="566.5" y="98">{labels.eq}</text>
                    <text x="778.8" y="98">{labels.eq}</text>
                    <text x="995" y="98">{labels.eq}</text>
                  </g>
                  <path d="M30 177 L30 1172" />
                  <path d="M21 186 L39 168 M21 1181 L39 1163" />
                  <text
                    stroke="none"
                    fontFamily="var(--font-sans)"
                    fontSize="24"
                    fillOpacity="0.75"
                    textAnchor="middle"
                    transform="translate(18 675) rotate(-90)"
                  >
                    {labels.height}
                  </text>
                  <path d="M463 700 L560 640" />
                  <text stroke="none" x="572" y="646" fontFamily="var(--font-display)" fontSize="34" fillOpacity="0.9">
                    {labels.joint}
                  </text>
                  <path d="M700 1155 L780 1100" />
                  <text stroke="none" x="792" y="1106" fontFamily="var(--font-display)" fontSize="34" fillOpacity="0.9">
                    {labels.plinth}
                  </text>
                </g>
              </svg>
            </div>
            <figcaption className="mt-4 max-w-xl text-[0.8125rem] text-ivory/60" style={{ opacity: "var(--cap)" }}>
              {caption}
            </figcaption>
          </figure>

          {/* Mobile: the current step under the drawing (all steps when still). */}
          <ol className="space-y-5 md:hidden">
            {steps
              .filter((_, i) => !animated || i === step)
              .map((s) => (
                <li key={s.title}>
                  <p className="display text-[1.4rem] leading-tight">{s.title}</p>
                  <p className="mt-1 text-[0.9375rem] text-ivory/70">{s.text}</p>
                </li>
              ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
