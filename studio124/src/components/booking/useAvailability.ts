"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Busy } from "@/lib/booking/availability";
import { addDays } from "@/lib/booking/time";

type MonthState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; busy: Busy[] };

/** yyyy-mm-01 → last day of that month. */
export function monthRange(month: string): { from: string; to: string } {
  const [y, m] = month.split("-").map(Number);
  const next = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, "0")}-01`;
  return { from: month, to: addDays(next, -1) };
}

/**
 * Busy periods for one calendar month, fetched once per month and kept while the wizard is open.
 * `reload` refetches after a conflict (someone else took the slot).
 */
export function useAvailability(month: string) {
  const cache = useRef(new Map<string, Busy[]>());
  const [state, setState] = useState<MonthState>({ status: "loading" });
  const [nonce, setNonce] = useState(0);
  const [serverNow, setServerNow] = useState<number | null>(null);

  useEffect(() => {
    const cached = cache.current.get(month);
    if (cached) {
      setState({ status: "ready", busy: cached });
      return;
    }
    const controller = new AbortController();
    setState({ status: "loading" });
    const { from, to } = monthRange(month);
    fetch(`/api/booking/availability?from=${from}&to=${to}`, { signal: controller.signal, cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ busy: Busy[]; now: number }>;
      })
      .then((data) => {
        cache.current.set(month, data.busy);
        setServerNow(data.now);
        setState({ status: "ready", busy: data.busy });
      })
      .catch((error: unknown) => {
        if ((error as Error).name !== "AbortError") setState({ status: "error" });
      });
    return () => controller.abort();
  }, [month, nonce]);

  const reload = useCallback(() => {
    cache.current.clear();
    setNonce((n) => n + 1);
  }, []);

  return { ...state, serverNow, reload } as MonthState & { serverNow: number | null; reload: () => void };
}
