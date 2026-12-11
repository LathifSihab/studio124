import { site } from "@/content/site";

/**
 * OpenStreetMap embed (no tracking cookies, so no consent banner needed).
 * The pin uses `site.geo`, which is still [À CONFIRMER].
 */
export function MapEmbed({ title }: { title: string }) {
  const { lat, lng } = site.geo;
  const bbox = [lng - 0.006, lat - 0.0028, lng + 0.006, lat + 0.0028].map((n) => n.toFixed(5)).join(",");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card border border-[#444] bg-slot">
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="absolute inset-0 size-full border-0 grayscale-[0.6] contrast-[1.05]"
      />
    </div>
  );
}
