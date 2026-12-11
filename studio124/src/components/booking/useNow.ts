"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, MINUTE / 2);
  return () => clearInterval(timer);
}

/** Current minute, stable between renders. */
const getSnapshot = () => Math.floor(Date.now() / MINUTE) * MINUTE;

/** Unknown while prerendering and hydrating: no clock reads on the server. */
const getServerSnapshot = () => null;

/** The current time (to the minute) in the browser, or null before hydration. */
export function useNow(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
