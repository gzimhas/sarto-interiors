"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Keeps links of the former single work page alive: #series/<image> opens the group page. */
export function OldWorkLinks({ targets }: { targets: Record<string, string> }) {
  const router = useRouter();
  useEffect(() => {
    const [group, image] = decodeURIComponent(window.location.hash.slice(1)).split("/");
    if (Object.hasOwn(targets, group)) router.replace(`${targets[group]}${image ? `#${image}` : ""}`);
  }, [router, targets]);
  return null;
}
