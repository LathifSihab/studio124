import { cx } from "@/lib/cx";

export type FactItem = { label: string; value: string; highlight?: boolean };

/** Label / value rows with hairline separators (the "Le plateau" facts list). */
export function FactsList({ facts, className }: { facts: ReadonlyArray<FactItem>; className?: string }) {
  return (
    <dl className={cx("flex flex-col border-t border-line", className)}>
      {facts.map((fact) => (
        <div key={fact.label} className="flex justify-between gap-4 border-b border-line py-[18px] text-base">
          <dt>{fact.label}</dt>
          <dd className={cx("text-right", fact.highlight ? "text-gold" : "text-text-faint")}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
