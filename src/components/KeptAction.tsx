"use client";

import { useEffect, useState, type ReactNode } from "react";
import { KEPT_EVENT, recall, TOUR_KEY } from "@/lib/selection";
import { Action } from "./ui";

/** Enquiry link on the showroom page: takes the rooms kept in the tour along. */
export function KeptAction({ href, children }: { href: string; children: ReactNode }) {
  const [kept, setKept] = useState<string[]>([]);
  useEffect(() => {
    const read = () => setKept(recall<{ kept?: string[] }>(TOUR_KEY)?.kept ?? []);
    read();
    window.addEventListener(KEPT_EVENT, read);
    return () => window.removeEventListener(KEPT_EVENT, read);
  }, []);
  return (
    <Action href={kept.length ? `${href}&keep=${kept.join(",")}` : href} tone="light">
      {children}
    </Action>
  );
}
