/** A nav item is active when its page is the current one (anchors never are). */
export function isActive(href: string, pathname: string) {
  return !href.includes("#") && href === pathname;
}

/**
 * Pages that open on a full-screen photo hero. The header floats over these (transparent until
 * the visitor scrolls); everywhere else it stays in the page flow as a sticky bar.
 * Keep in sync with the pages that render <Hero> or <PageHero image=…>.
 */
const heroRoutes = new Set(["/", "/services", "/atelier-cinema", "/appartement", "/tarifs", "/contact", "/galerie"]);

export function hasFullscreenHero(pathname: string) {
  return heroRoutes.has(pathname);
}
