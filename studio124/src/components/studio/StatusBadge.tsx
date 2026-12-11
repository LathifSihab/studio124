import { statusLabel, type BookingStatus } from "@/lib/booking/types";
import { cx } from "@/lib/cx";

const tone: Record<BookingStatus, string> = {
  pending: "bg-gold text-ink",
  awaiting_payment: "border border-gold text-gold",
  confirmed: "bg-[#2f4a35] text-[#bfe6c6]",
  rejected: "border border-line-strong text-text-faint",
  cancelled: "border border-line-strong text-text-faint",
  expired: "border border-line-strong text-text-faint",
};

export function StatusBadge({ status, block }: { status: BookingStatus; block?: boolean }) {
  return (
    <span className={cx("inline-flex rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap", tone[status])}>
      {block && status === "confirmed" ? "Bloqué" : statusLabel[status]}
    </span>
  );
}
