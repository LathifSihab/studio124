"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { bookingCopy } from "@/content/booking";
import {
  bookingWindow,
  dayHasAvailableSlot,
  slotStatusLabel,
  slotsForDay,
  type Busy,
} from "@/lib/booking/availability";
import { isRush } from "@/lib/booking/pricing";
import { addDays, addHours, formatLongDate, formatMonth, formatTime, fromLocal, weekdayIndex } from "@/lib/booking/time";
import { cx } from "@/lib/cx";
import { FieldError } from "./fields";
import { useAvailability } from "./useAvailability";

const copy = bookingCopy.schedule;

type ScheduleStepProps = {
  now: number;
  hours: number;
  date?: string;
  startHour?: number;
  errors: { date?: string; startHour?: string };
  onChange: (value: { date?: string; startHour?: number }) => void;
  /** Lets the wizard check the chosen slot against the latest busy periods. */
  onBusy: (busy: Busy[] | null) => void;
};

const monthOf = (date: string) => `${date.slice(0, 7)}-01`;

function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split("-").map(Number);
  const index = y * 12 + (m - 1) + delta;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, "0")}-01`;
}

export function ScheduleStep({ now, hours, date, startHour, errors, onChange, onBusy }: ScheduleStepProps) {
  const range = bookingWindow(now);
  const [month, setMonth] = useState(() => monthOf(date ?? range.first));
  const availability = useAvailability(month);
  const busy = availability.status === "ready" ? availability.busy : null;

  // Report the month's busy periods up (used to re-check the chosen slot before continuing).
  useEffect(() => onBusy(busy), [busy, onBusy]);

  const days = useMemo(() => {
    const [y, m] = month.split("-").map(Number);
    const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return Array.from({ length: count }, (_, i) => {
      const day = addDays(month, i);
      const outside = day < range.first || day > range.last;
      const full = !outside && busy !== null && !dayHasAvailableSlot(day, hours, now, busy);
      return { day, label: i + 1, disabled: outside || full, outside, full };
    });
  }, [month, busy, hours, now, range.first, range.last]);

  const slots = useMemo(
    () => (date && busy ? slotsForDay(date, hours, now, busy) : []),
    [date, busy, hours, now],
  );

  const canPrev = month > monthOf(range.first);
  const canNext = month < monthOf(range.last);
  const lead = weekdayIndex(month);
  const selectedStart = date !== undefined && startHour !== undefined ? fromLocal(date, startHour) : null;

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Calendar */}
        <section aria-labelledby="calendar-title" className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h3 id="calendar-title" className="font-display text-lg font-bold capitalize">
              {formatMonth(month)}
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setMonth(shiftMonth(month, -1))}
                disabled={!canPrev}
                aria-label={copy.previousMonth}
                className="flex size-11 items-center justify-center rounded-full border border-line-strong hover:border-gold disabled:opacity-30 disabled:hover:border-line-strong"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setMonth(shiftMonth(month, 1))}
                disabled={!canNext}
                aria-label={copy.nextMonth}
                className="flex size-11 items-center justify-center rounded-full border border-line-strong hover:border-gold disabled:opacity-30 disabled:hover:border-line-strong"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div role="group" aria-label={copy.calendarLabel} className="grid grid-cols-7 gap-1.5">
            {copy.weekdays.map((d, i) => (
              <span key={d} className="pb-1 text-center text-xs tracking-[0.08em] text-text-faint uppercase">
                <abbr title={copy.weekdaysLong[i]} className="no-underline">
                  {d}
                </abbr>
              </span>
            ))}
            {Array.from({ length: lead }, (_, i) => (
              <span key={`pad-${i}`} aria-hidden="true" />
            ))}
            {days.map(({ day, label, disabled, full }) => {
              const selected = day === date;
              const longLabel = formatLongDate(fromLocal(day, 12) ?? new Date(`${day}T12:00:00Z`));
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  aria-pressed={selected}
                  aria-label={`${longLabel}${full ? ` — ${copy.legend.unavailable.toLowerCase()}` : ""}`}
                  onClick={() => onChange({ date: day, startHour: undefined })}
                  className={cx(
                    "flex aspect-square min-h-11 items-center justify-center rounded-[10px] text-[15px] tabular-nums transition-colors",
                    selected
                      ? "bg-gold font-bold text-ink"
                      : disabled
                        ? cx("text-text-faint/50", full && "line-through")
                        : "border border-line text-white hover:border-gold",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {availability.status === "loading" && (
            <p role="status" className="text-sm text-text-subtle">
              {copy.loading}
            </p>
          )}
          {availability.status === "error" && (
            <p role="alert" className="flex flex-wrap items-center gap-3 text-sm text-[#ff8a80]">
              {copy.loadError}
              <button type="button" onClick={availability.reload} className="min-h-11 text-gold underline">
                {copy.retry}
              </button>
            </p>
          )}
          <FieldError id="date-error" message={errors.date} />
        </section>

        {/* Start times */}
        <section aria-labelledby="slots-title" className="flex flex-col gap-4">
          <h3 id="slots-title" className="font-display text-lg font-bold first-letter:uppercase">
            {date ? copy.slotsLabel(formatLongDate(fromLocal(date, 12)!)) : copy.slotsLabel("…")}
          </h3>
          {!date ? (
            <p className="text-sm text-text-subtle">{copy.pickDateFirst}</p>
          ) : busy === null ? (
            <p className="text-sm text-text-subtle">{copy.loading}</p>
          ) : !slots.some((s) => s.status === "available") ? (
            <p className="text-sm text-text-subtle">{copy.noSlots}</p>
          ) : (
            <div role="group" aria-label={copy.slotsLabel(formatLongDate(fromLocal(date, 12)!))} className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {slots.map((slot) => {
                const available = slot.status === "available";
                const selected = slot.hour === startHour;
                const end = slot.start ? formatTime(addHours(slot.start, hours)) : "";
                return (
                  <button
                    key={slot.hour}
                    type="button"
                    disabled={!available}
                    aria-pressed={selected}
                    aria-label={`${slot.label}, ${available ? copy.endsAt(end) : slotStatusLabel[slot.status]}`}
                    title={available ? copy.endsAt(end) : slotStatusLabel[slot.status]}
                    onClick={() => onChange({ date, startHour: slot.hour })}
                    className={cx(
                      "min-h-11 rounded-full text-sm tabular-nums transition-colors",
                      selected
                        ? "bg-gold font-bold text-ink"
                        : available
                          ? "border border-line-button text-white hover:border-gold"
                          : "text-text-faint/50 line-through",
                    )}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          )}
          <FieldError id="startHour-error" message={errors.startHour} />

          {selectedStart && (
            <p className="rounded-input border border-line bg-bg px-4 py-3 text-sm text-text">
              {formatLongDate(selectedStart)} · {formatTime(selectedStart)} – {formatTime(addHours(selectedStart, hours))}
              {isRush(selectedStart, now) && <span className="mt-1 block text-gold">{copy.rushApplies}</span>}
            </p>
          )}
          <p className="text-[13px] text-text-subtle">{copy.nightNote}</p>
        </section>
      </div>
    </div>
  );
}
