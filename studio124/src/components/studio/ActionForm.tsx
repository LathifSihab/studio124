"use client";

import { useActionState, type ReactNode } from "react";
import type { ActionState } from "@/app/studio/actions";
import { buttonClasses } from "@/components/ui/Button";
import { cx } from "@/lib/cx";

type ActionFormProps = {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  /** Hidden fields, e.g. { id }. */
  hidden?: Record<string, string>;
  submit: string;
  pending?: string;
  variant?: "primary" | "secondary" | "outline-gold";
  /** Ask before running (refuse, cancel…). */
  confirm?: string;
  className?: string;
  children?: ReactNode;
};

/** A staff form bound to a Server Action, with pending state and the action's message. */
export function ActionForm({
  action,
  hidden,
  submit,
  pending: pendingLabel = "…",
  variant = "primary",
  confirm,
  className,
  children,
}: ActionFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
      className={cx("flex flex-col gap-4", className)}
    >
      {hidden && Object.entries(hidden).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
      {children}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className={cx(buttonClasses(variant, "sm"), "disabled:cursor-wait disabled:opacity-70")}>
          {pending ? pendingLabel : submit}
        </button>
        <p role="status" aria-live="polite" className={cx("text-sm empty:hidden", state.error ? "text-[#ff8a80]" : "text-gold")}>
          {state.error ?? state.ok ?? ""}
        </p>
      </div>
    </form>
  );
}
