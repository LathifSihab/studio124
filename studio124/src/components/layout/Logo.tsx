import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/images/logo/studio124-gold.png";
import { cx } from "@/lib/cx";

/** The Studio 124 logo (gold version from studio124.be), linking home. `compact` shrinks it in the scrolled header. */
export function Logo({ onClick, compact }: { onClick?: () => void; compact?: boolean }) {
  return (
    <Link href="/" onClick={onClick} className="flex shrink-0 items-center no-underline">
      <Image
        src={logo}
        alt="Studio 124 — accueil"
        preload
        className={cx("w-auto transition-[height] duration-300", compact ? "h-11" : "h-14")}
        sizes="90px"
      />
    </Link>
  );
}
