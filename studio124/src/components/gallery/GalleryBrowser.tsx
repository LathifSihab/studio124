"use client";

import { useSearchParams } from "next/navigation";
import { parseFilter, type FilterKey } from "@/content/gallery";
import { GalleryView } from "./GalleryView";

/**
 * Holds the active filter in the URL (?cat=mode) so filtered views can be shared,
 * survive a reload and work with the back button. Must sit inside <Suspense>.
 */
export function GalleryBrowser() {
  const searchParams = useSearchParams();
  const active = parseFilter(searchParams.get("cat"));

  function select(key: FilterKey) {
    if (key === active) return;
    const params = new URLSearchParams(window.location.search);
    if (key === "tout") params.delete("cat");
    else params.set("cat", key);
    const query = params.toString();
    // Native History API: Next.js syncs useSearchParams without a server round trip.
    window.history.pushState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
  }

  return <GalleryView active={active} onSelect={select} />;
}
