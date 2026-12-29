"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Group = { id: string; title: string; count: number; content: ReactNode };

/**
 * Element filter for the work page. All groups by default; a choice shows one
 * group. Links open a group (#series) or one photograph in it
 * (#series/ueberbauung58-divider). Scrolling waits until the filter is applied,
 * otherwise the browser keeps a position far below the shortened list.
 * Without JavaScript every group is shown.
 */
export function WorkBrowser({ groups, label, all }: { groups: Group[]; label: string; all: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [target, setTarget] = useState<{ group: string; image?: string } | null>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = () => {
      const [id, image] = decodeURIComponent(window.location.hash.slice(1)).split("/");
      if (!groups.some((g) => g.id === id)) return;
      setActive(id);
      setTarget({ group: id, image });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [groups]);

  useEffect(() => {
    if (!target || active !== target.group) return;
    const frame = requestAnimationFrame(() => {
      const figure = target.image
        ? list.current?.querySelector<HTMLElement>(`[data-work="${CSS.escape(target.image)}"]`)
        : null;
      (figure ?? list.current)?.scrollIntoView({ block: "start", behavior: "instant" });
      figure?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  const choose = (id: string | null) => {
    setTarget(null);
    setActive(id);
    const url = id ? `#${id}` : window.location.pathname + window.location.search;
    window.history.replaceState(null, "", url);
    document.getElementById("work-list")?.scrollIntoView({ block: "start" });
  };

  const chip = (on: boolean) =>
    `whitespace-nowrap border px-3.5 py-1.5 text-[0.8125rem] transition-colors ${
      on ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/20 text-charcoal/80 hover:border-charcoal/60"
    }`;

  return (
    <>
      <nav aria-label={label} className="sticky top-[var(--header-offset,0px)] z-30 border-b transition-[top] duration-500 ease-editorial border-charcoal/10 bg-ivory/95 backdrop-blur-[2px]">
        <div className="mx-auto flex w-full max-w-[1480px] items-center gap-2 overflow-x-auto px-gutter py-3 [scrollbar-width:none]">
          <span className="mr-2 hidden shrink-0 text-[0.8125rem] text-charcoal/70 md:inline">{label}</span>
          <button type="button" className={chip(active === null)} aria-pressed={active === null} onClick={() => choose(null)}>
            {all}
          </button>
          {groups.map((g) => (
            <button
              key={g.id}
              type="button"
              className={chip(active === g.id)}
              aria-pressed={active === g.id}
              onClick={() => choose(g.id)}
            >
              {g.title}
              <span className="ml-1.5 opacity-60">{g.count}</span>
            </button>
          ))}
        </div>
      </nav>
      <div id="work-list" ref={list} className="scroll-mt-36">
        {groups
          .filter((g) => active === null || g.id === active)
          .map((g) => (
            <div key={g.id}>{g.content}</div>
          ))}
      </div>
    </>
  );
}
