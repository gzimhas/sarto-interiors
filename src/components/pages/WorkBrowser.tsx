"use client";

import { useEffect, useState, type ReactNode } from "react";

type Group = { id: string; title: string; count: number; content: ReactNode };

/**
 * Element filter for the work page. All groups by default; a choice shows one
 * group. Links from the homepage (#wine, #series ...) open with that group.
 * Without JavaScript every group is shown.
 */
export function WorkBrowser({ groups, label, all }: { groups: Group[]; label: string; all: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (groups.some((g) => g.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [groups]);

  const choose = (id: string | null) => {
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
      <nav aria-label={label} className="sticky top-0 z-30 border-b border-charcoal/10 bg-ivory/95 backdrop-blur-[2px]">
        <div className="mx-auto flex w-full max-w-[1480px] items-center gap-2 overflow-x-auto px-gutter py-3 [scrollbar-width:none]">
          <span className="mr-2 hidden shrink-0 text-[0.8125rem] text-charcoal/55 md:inline">{label}</span>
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
      <div id="work-list" className="scroll-mt-16">
        {groups
          .filter((g) => active === null || g.id === active)
          .map((g) => (
            <div key={g.id}>{g.content}</div>
          ))}
      </div>
    </>
  );
}
