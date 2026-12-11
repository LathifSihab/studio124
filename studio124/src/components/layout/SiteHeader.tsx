"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { hasFullscreenHero, isActive } from "@/lib/nav";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/** True once the page has scrolled past the top few pixels. */
function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);
  return scrolled;
}

/**
 * Site header. Over a full-screen photo hero it floats (fixed, transparent); elsewhere it is a sticky bar.
 * Once the visitor scrolls it gets a frosted background and tightens up.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const scrolled = useScrolled();
  const overlay = hasFullscreenHero(pathname);
  const solid = scrolled || !overlay;
  const closeMenu = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  return (
    <header className={cx("inset-x-0 top-0 z-40", overlay ? "fixed" : "sticky")}>
      {/*
        Background layer. The blur sits on this sibling rather than on <header>: backdrop-filter
        makes an element the containing block of its fixed children, which would trap the mobile menu.
      */}
      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-0 -z-10 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          solid
            ? "border-white/[0.08] bg-bg-deep/75 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      />

      <div
        className={cx(
          "mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-5 sm:gap-5 transition-[padding] duration-300 sm:px-10",
          scrolled ? "py-3 sm:py-3.5" : "py-5 sm:py-7",
        )}
      >
        <Logo compact={scrolled} />

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex font-display text-xs font-semibold tracking-[0.06em] uppercase xl:gap-1 xl:text-[13px] xl:tracking-[0.1em]">
            {site.nav.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "group relative inline-flex min-h-11 items-center px-2 no-underline xl:px-3",
                      active ? "text-gold" : "text-nav hover:text-white",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute inset-x-2 bottom-2 h-px origin-left bg-current transition-transform duration-300 xl:inset-x-3",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <ButtonLink href={site.bookingUrl} variant="outline-gold" size="sm" className="backdrop-blur-sm max-[399px]:px-4">
            Réserver
          </ButtonLink>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Ouvrir le menu"
            onClick={() => setOpen(true)}
            className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white backdrop-blur-sm lg:hidden"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileMenu id="menu-mobile" open={open} pathname={pathname} onClose={closeMenu} />
    </header>
  );
}
