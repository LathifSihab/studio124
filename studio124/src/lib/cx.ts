/** Join class names, skipping falsy values. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** True for links that leave the site (booking engine, socials…). */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
