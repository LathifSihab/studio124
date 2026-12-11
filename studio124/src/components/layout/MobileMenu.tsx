"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { Logo } from "./Logo";
import { isActive } from "@/lib/nav";

type Props = { id: string; open: boolean; pathname: string; onClose: () => void };

/** Full-screen dark overlay under 1024px. Focus is trapped while open; Esc closes it. */
export function MobileMenu({ id, open, pathname, onClose }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const focusables = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <div
      ref={panel}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      hidden={!open}
      className="fixed inset-0 z-50 overflow-y-auto bg-bg lg:hidden"
    >
      <div className="flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
        <Logo onClick={onClose} />
        <button
          ref={closeButton}
          type="button"
          aria-label="Fermer le menu"
          onClick={onClose}
          className="flex size-11 items-center justify-center rounded-full border border-line-strong text-white"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Navigation principale (mobile)" className="px-5 pt-6 pb-12 sm:px-10">
        <ul className="flex flex-col border-t border-line">
          {site.nav.map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <li key={item.label} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "flex min-h-16 items-center font-display text-2xl font-extrabold tracking-[0.04em] uppercase no-underline",
                    active ? "text-gold" : "text-white hover:text-gold-hover",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <ButtonLink href={site.bookingUrl} arrow className="mt-10 w-full">
          Réserver le studio
        </ButtonLink>
      </nav>
    </div>
  );
}
