"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarCheck, CircleAlert, Loader2 } from "lucide-react";
import { bookConsultation } from "@/app/actions/booking";
import type { Day } from "@/lib/booking";
import { type BookingState, meetingTypes } from "@/lib/booking-schema";
import { cn } from "@/lib/utils";
import { inputClass } from "./contact-form";
import { buttonClass } from "./ui";

const initial: BookingState = { status: "idle" };

const chip =
  "rounded-2xl border border-hair bg-page transition-colors hover:border-ink-3 focus-within:ring-2 focus-within:ring-signal/30";
const chipOn = "border-signal bg-signal-fill/10 hover:border-signal";

export function BookingWidget({ days, timeZoneLabel }: { days: Day[]; timeZoneLabel: string }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(bookConsultation, initial);
  const values = state.status === "error" ? (state.values ?? {}) : {};
  const errors = state.status === "error" ? (state.errors ?? {}) : {};

  const initialDay = days.find((d) => d.slots.some((s) => s.start === values.start))?.date ?? days[0]?.date;
  const [day, setDay] = useState(initialDay);
  const [start, setStart] = useState(values.start ?? "");
  const [meeting, setMeeting] = useState<string>(values.meeting || meetingTypes[0]);
  const alertRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state.status !== "error") return;
    alertRef.current?.focus();
    if (state.stale) {
      setStart("");
      router.refresh();
    }
  }, [state, router]);

  if (days.length === 0) {
    return (
      <p className="text-[1rem] leading-relaxed text-ink-2">
        There are no open times in the next two weeks. Please{" "}
        <a href="/contact" className="font-medium text-ink underline underline-offset-4">
          send a consultation request
        </a>{" "}
        and Viet will find a time with you.
      </p>
    );
  }

  const selectedDay = days.find((d) => d.date === day) ?? days[0];
  const chosen = days.flatMap((d) => d.slots.map((s) => ({ ...s, day: d }))).find((s) => s.start === start);

  return (
    <form action={action} noValidate className="space-y-8">
      {state.status === "error" ? (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-600/30 bg-red-600/10 p-4 text-[0.9375rem]"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      ) : null}

      <div>
        <h3 id="day-label" className="font-display text-lg font-semibold">
          Pick a day
        </h3>
        <div role="group" aria-labelledby="day-label" className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-2">
          {days.map((d) => {
            const on = d.date === selectedDay.date;
            return (
              <button
                key={d.date}
                type="button"
                aria-pressed={on}
                onClick={() => setDay(d.date)}
                className={cn(chip, on && chipOn, "flex min-w-[4.75rem] shrink-0 flex-col items-center px-3 py-3")}
              >
                <span className="text-xs text-ink-2">{d.weekday}</span>
                <span className="mt-0.5 font-display text-[1.05rem] font-semibold">{d.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <fieldset>
        <legend className="font-display text-lg font-semibold">
          Pick a time <span className="ml-1 font-sans text-sm font-normal text-ink-2">({timeZoneLabel})</span>
        </legend>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {selectedDay.slots.map((s) => (
            <label key={s.start} className={cn(chip, start === s.start && chipOn, "cursor-pointer py-3 text-center text-[0.9375rem] font-medium")}>
              <input
                type="radio"
                name="start"
                value={s.start}
                checked={start === s.start}
                onChange={() => {
                  setStart(s.start);
                  requestAnimationFrame(() => detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
                }}
                className="sr-only"
              />
              {s.label}
            </label>
          ))}
        </div>
        {errors.start ? <p className="mt-2 text-sm text-red-700 dark:text-red-400">{errors.start}</p> : null}
      </fieldset>

      <div className={cn("space-y-5 border-t border-hair pt-7", !chosen && "opacity-60")}>
        <div>
          <h3 ref={detailsRef} className="scroll-mt-28 font-display text-lg font-semibold">
            Your details
          </h3>
          <p className="mt-1 text-[0.9375rem] text-ink-2" aria-live="polite">
            {chosen
              ? `${chosen.day.weekday}, ${chosen.day.label} at ${chosen.label} ${timeZoneLabel}`
              : "Choose a time above first."}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Your name" name="name" autoComplete="name" defaultValue={values.name} error={errors.name} required />
          <Input label="Email" name="email" type="email" autoComplete="email" defaultValue={values.email} error={errors.email} required />
        </div>
        <Input label="Business name" name="business" autoComplete="organization" defaultValue={values.business} optional />

        <fieldset>
          <legend className="mb-2 text-sm font-medium">How should we meet?</legend>
          <div className="flex flex-wrap gap-2">
            {meetingTypes.map((m) => (
              <label
                key={m}
                className="flex cursor-pointer items-center gap-2.5 rounded-full border border-hair bg-page px-4 py-2.5 text-[0.9375rem] transition-colors has-[:checked]:border-signal has-[:checked]:bg-signal-fill/10"
              >
                <input
                  type="radio"
                  name="meeting"
                  value={m}
                  checked={meeting === m}
                  onChange={() => setMeeting(m)}
                  className="size-4 accent-[var(--signal)] [color-scheme:light]"
                />
                {m}
              </label>
            ))}
          </div>
        </fieldset>

        <Input
          label={meeting === "Phone call" ? "Phone number Viet should call" : "Phone"}
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue={values.phone}
          error={errors.phone}
          optional={meeting === "Phone call" ? undefined : "optional"}
          required={meeting === "Phone call"}
        />

        <div>
          <label htmlFor="notes" className="mb-2 block text-sm font-medium">
            What would you like to talk about?<span className="ml-1.5 font-normal text-ink-2">(optional)</span>
          </label>
          <textarea id="notes" name="notes" rows={3} maxLength={2000} defaultValue={values.notes} className={cn(inputClass(false), "resize-y")} />
        </div>

        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Leave this empty <input type="text" name="company_url" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={pending || !chosen}
            data-track="booking_submit"
            className={buttonClass("primary", "w-full px-7 py-4 text-base disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto")}
          >
            {pending ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Booking…
              </>
            ) : (
              <>
                <CalendarCheck className="size-4" aria-hidden="true" /> Confirm booking
              </>
            )}
          </button>
          <p className="text-sm text-ink-2">You&apos;ll get a calendar invite by email.</p>
        </div>
      </div>
    </form>
  );
}

function Input({
  label,
  name,
  error,
  optional,
  ...rest
}: { label: string; name: string; error?: string; optional?: string | boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-ink-2">(optional)</span> : null}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
        {...rest}
      />
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
