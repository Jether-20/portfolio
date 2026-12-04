"use client";

/**
 * CLIENT COMPONENT — the contact form uses React 19's useActionState to track
 * pending/return state from the Server Action, plus a ref to reset fields on
 * success. These need client-side state and effects. The Server Action it calls
 * (sendContactEmail) still runs on the server.
 */

import { useActionState, useEffect, useId, useRef } from "react";
import { sendContactEmail } from "@/lib/actions";
import { initialContactState } from "@/lib/validation";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    sendContactEmail,
    initialContactState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  // Clear the form after a successful send.
  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state.status]);

  const fieldError = (name: "name" | "email" | "message") =>
    state.errors?.[name];

  return (
    <form ref={formRef} action={formAction} className="space-y-5" noValidate>
      {/* Honeypot — invisible to people (sighted and screen reader), catches
          naive bots. Labelled so that anyone who does see it leaves it empty. */}
      <div aria-hidden="true" hidden>
        <label htmlFor={`${uid}-website`}>Leave this field empty</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label
          htmlFor={`${uid}-name`}
          className="mb-1.5 block text-sm font-medium text-[var(--text)]"
        >
          Name
        </label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          aria-invalid={fieldError("name") ? true : undefined}
          aria-describedby={fieldError("name") ? `${uid}-name-error` : undefined}
          className="w-full rounded-sm border border-[var(--text-muted)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-[var(--text)] placeholder:text-[var(--text-muted)]"
          placeholder="Your name"
        />
        {fieldError("name") ? (
          <p id={`${uid}-name-error`} className="mt-1.5 text-sm text-[var(--accent-hover)]">
            {fieldError("name")}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={`${uid}-email`}
          className="mb-1.5 block text-sm font-medium text-[var(--text)]"
        >
          Email
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={fieldError("email") ? true : undefined}
          aria-describedby={fieldError("email") ? `${uid}-email-error` : undefined}
          className="w-full rounded-sm border border-[var(--text-muted)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-[var(--text)] placeholder:text-[var(--text-muted)]"
          placeholder="you@example.com"
        />
        {fieldError("email") ? (
          <p id={`${uid}-email-error`} className="mt-1.5 text-sm text-[var(--accent-hover)]">
            {fieldError("email")}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={`${uid}-message`}
          className="mb-1.5 block text-sm font-medium text-[var(--text)]"
        >
          Message
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          required
          rows={5}
          aria-invalid={fieldError("message") ? true : undefined}
          aria-describedby={
            fieldError("message") ? `${uid}-message-error` : undefined
          }
          className="w-full resize-y rounded-sm border border-[var(--text-muted)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-[var(--text)] placeholder:text-[var(--text-muted)]"
          placeholder="Tell me about your project or just say hi."
        />
        {fieldError("message") ? (
          <p id={`${uid}-message-error`} className="mt-1.5 text-sm text-[var(--accent-hover)]">
            {fieldError("message")}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="button button-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Sending…" : "Send message"}
      </button>

      {/* Status announcement for screen readers and sighted users. */}
      <p
        role="status"
        aria-live="polite"
        className={
          state.status === "success"
            ? "text-sm font-medium text-[var(--text-muted)]"
            : state.status === "error"
              ? "text-sm font-medium text-[var(--accent-hover)]"
              : "sr-only"
        }
      >
        {state.message}
      </p>
    </form>
  );
}
