"use client";

import { useActionState } from "react";
import { advanceAction, loginAction } from "@/app/actions";

export function LoginForm() {
  const [message, submit, pending] = useActionState(loginAction, "");
  return (
    <form action={submit} className="login-form">
      <label>
        Email
        <input
          type="email"
          name="email"
          autoComplete="username"
          required
          maxLength={190}
        />
      </label>
      <label>
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          maxLength={128}
        />
      </label>
      {message && (
        <p role="alert" className="error">
          {message}
        </p>
      )}
      <button type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export function FulfillmentForm({
  order,
  from,
  label,
}: {
  order: string;
  from: string;
  label: string;
}) {
  const [message, submit, pending] = useActionState(advanceAction, "");
  return (
    <form action={submit} className="fulfillment">
      <input type="hidden" name="order" value={order} />
      <input type="hidden" name="from" value={from} />
      <button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Mark " + label.toLowerCase()}
      </button>
      {message && (
        <p role="alert" className="error">
          {message}
        </p>
      )}
    </form>
  );
}
