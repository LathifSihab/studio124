import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const pages = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/tarifs", priority: 0.9 },
  { path: "/galerie", priority: 0.8 },
  { path: "/atelier-cinema", priority: 0.8 },
  { path: "/appartement", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/reserver", priority: 0.9 },
  { path: "/reserver/conditions", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority }));
}
