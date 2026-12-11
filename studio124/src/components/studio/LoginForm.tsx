"use client";

import { useActionState } from "react";
import { login } from "@/app/studio/actions";
import { studioCopy } from "@/content/booking";
import { buttonClasses } from "@/components/ui/Button";
import { inputClasses } from "@/components/booking/fields";
import { cx } from "@/lib/cx";

const copy = studioCopy.login;

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="flex flex-col gap-5 rounded-collage bg-surface p-6 sm:p-8">
      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-[13px] text-text-muted">
          {copy.password}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "password-error" : undefined}
          className={cx(inputClasses, "h-12")}
        />
        {state.error && (
          <span id="password-error" className="text-[13px] text-[#ff8a80]">
            {state.error}
          </span>
        )}
      </div>
      <button type="submit" disabled={pending} className={cx(buttonClasses("primary", "md"), "disabled:opacity-70")}>
        {copy.submit}
      </button>
    </form>
  );
}
