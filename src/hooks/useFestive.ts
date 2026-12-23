"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

/**
 * The festive window: 15 December to 6 January (Epiphany) inclusive, in the
 * visitor's local time.
 */
export function isFestiveSeason(date: Date = new Date()): boolean {
  const month = date.getMonth();
  const day = date.getDate();
  return (month === 11 && day >= 15) || (month === 0 && day <= 6);
}

const noopSubscribe = () => () => {};

/**
 * Whether to show the Christmas touches, driven by `site.festive`.
 *
 * The page is prerendered as static HTML, so checking the date during the
 * build would freeze on the deploy day. With `"auto"` the check runs in the
 * browser instead: the server render and hydration say `false`, then React
 * re-renders with the visitor's real date. A forced `true`/`false` is
 * identical on both sides, so it never changes after load.
 */
export function useFestive(): boolean {
  const setting = site.festive;
  return useSyncExternalStore(
    noopSubscribe,
    () => (setting === "auto" ? isFestiveSeason() : setting),
    () => (setting === "auto" ? false : setting)
  );
}
