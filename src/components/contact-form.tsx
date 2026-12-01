"use client";

import { type InputHTMLAttributes, type ReactNode, useActionState, useEffect, useRef, useState } from "react";
import { ArrowRight, CircleAlert, Loader2 } from "lucide-react";
import { submitIntake } from "@/app/actions/contact";
import {
  type IntakeFields,
  type IntakeState,
  challengeOptions,
  contactMethods,
  industries,
  limits,
} from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { buttonClass } from "./ui";

const initial: IntakeState = { status: "idle" };

/** Consultation intake form. On success the server redirects to /contact/thanks. */
export function ContactForm() {
  const [state, action, pending] = useActionState(submitIntake, initial);
  const [renderedAt, setRenderedAt] = useState("");
  const [source, setSource] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRenderedAt(String(Date.now()));
    setSource(document.referrer ? `referrer: ${document.referrer}` : "direct");
  }, []);
  useEffect(() => {
    if (state.status === "error") statusRef.current?.focus();
  }, [state]);

  const errors = state.status === "error" ? (state.errors ?? {}) : {};
  const values: Partial<IntakeFields> = state.status === "error" ? (state.values ?? {}) : {};

  return (
    <form action={action} noValidate className="space-y-6">
      {state.status === "error" ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-600/30 bg-red-600/10 p-4 text-[0.9375rem]"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required autoComplete="name" maxLength={limits.short} error={errors.name} defaultValue={values.name} />
        <Field label="Business name" name="business" required autoComplete="organization" maxLength={limits.short} error={errors.business} defaultValue={values.business} />
      </div>

      <div>
        <label htmlFor="industry" className="mb-2 block text-sm font-medium">
          Industry
        </label>
        <select
          id="industry"
          name="industry"
          required
          defaultValue={values.industry ?? ""}
          aria-invalid={!!errors.industry}
          aria-describedby={errors.industry ? "industry-error" : undefined}
          className={inputClass(!!errors.industry)}
        >
          <option value="" disabled>
            Choose one
          </option>
          {industries.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <FieldError id="industry-error" error={errors.industry} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required autoComplete="email" maxLength={limits.email} error={errors.email} defaultValue={values.email} />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={20}
          optional="needed for calls or texts"
          error={errors.phone}
          defaultValue={values.phone}
        />
      </div>

      <Field
        label="Website"
        name="website"
        type="text"
        inputMode="url"
        autoComplete="url"
        placeholder="yourbusiness.com"
        maxLength={limits.url}
        optional="if you have one"
        error={errors.website}
        defaultValue={values.website}
      />

      <Fieldset legend="What are you dealing with?" hint="Choose any that apply." error={errors.challenges} errorId="challenges-error">
        <div className="grid gap-2 sm:grid-cols-2">
          {challengeOptions.map((c) => (
            <label
              key={c}
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-hair bg-page px-4 py-3 text-[0.9375rem] transition-colors has-[:checked]:border-signal has-[:checked]:bg-signal-fill/10"
            >
              <input
                type="checkbox"
                name="challenges"
                value={c}
                defaultChecked={values.challenges?.includes(c)}
                className="mt-1 size-4 shrink-0 accent-[var(--signal)] [color-scheme:light]"
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </Fieldset>

      <TextArea
        label="Anything else we should know?"
        name="challengeDetails"
        optional="optional"
        rows={3}
        placeholder="What's happening today, and what have you tried?"
        error={errors.challengeDetails}
        defaultValue={values.challengeDetails}
      />

      <TextArea
        label="What would a win look like in 90 days?"
        name="outcomes"
        required
        rows={3}
        placeholder="For example: fewer missed calls, less time on scheduling, a website that brings in quotes."
        error={errors.outcomes}
        defaultValue={values.outcomes}
      />

      <Fieldset legend="How should we reach you?" error={errors.contactMethod} errorId="contactMethod-error">
        <div className="flex flex-wrap gap-2">
          {contactMethods.map((m) => (
            <label
              key={m}
              className="flex cursor-pointer items-center gap-2.5 rounded-full border border-hair bg-page px-4 py-2.5 text-[0.9375rem] transition-colors has-[:checked]:border-signal has-[:checked]:bg-signal-fill/10"
            >
              <input
                type="radio"
                name="contactMethod"
                value={m}
                required
                defaultChecked={values.contactMethod === m}
                className="size-4 accent-[var(--signal)] [color-scheme:light]"
              />
              {m}
            </label>
          ))}
        </div>
      </Fieldset>

      {/* Spam protection: a field people never see, plus the time the form was shown. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="renderedAt" value={renderedAt} />
      <input type="hidden" name="source" value={source} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className={buttonClass("primary", "w-full px-7 py-4 text-base sm:w-auto")}>
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Request my free consultation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-sm text-ink-3">
          No obligation. See our <a href="/privacy" className="underline underline-offset-4 hover:text-ink">privacy note</a>.
        </p>
      </div>
    </form>
  );
}

export function inputClass(invalid: boolean) {
  return cn(
    "block w-full rounded-2xl border bg-page px-4 py-3.5 text-[0.9875rem] text-ink placeholder:text-ink-3 transition-colors",
    "focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/25",
    invalid ? "border-red-600/70" : "border-hair",
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
      {error}
    </p>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: ReactNode; optional?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
      {children}
      {optional ? <span className="ml-1.5 font-normal text-ink-3">({optional})</span> : null}
    </label>
  );
}

function Field({
  label,
  name,
  error,
  optional,
  ...props
}: {
  label: string;
  name: keyof IntakeFields;
  error?: string;
  optional?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
        {...props}
      />
      <FieldError id={`${name}-error`} error={error} />
    </div>
  );
}

function TextArea({
  label,
  name,
  error,
  optional,
  required,
  rows,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: keyof IntakeFields;
  error?: string;
  optional?: string;
  required?: boolean;
  rows: number;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div>
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <textarea
        id={name}
        name={name}
        required={required}
        rows={rows}
        maxLength={limits.long}
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(inputClass(!!error), "resize-y")}
      />
      <FieldError id={`${name}-error`} error={error} />
    </div>
  );
}

function Fieldset({
  legend,
  hint,
  error,
  errorId,
  children,
}: {
  legend: string;
  hint?: string;
  error?: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-invalid={!!error}>
      <legend className="mb-2 text-sm font-medium">
        {legend}
        {hint ? <span className="ml-1.5 font-normal text-ink-3">{hint}</span> : null}
      </legend>
      {children}
      <FieldError id={errorId} error={error} />
    </fieldset>
  );
}
