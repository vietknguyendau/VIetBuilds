/** Shared by the booking form (client) and the booking action (server). */

export type BookingFields = {
  start: string;
  name: string;
  email: string;
  phone: string;
  business: string;
  notes: string;
  meeting: string;
};

export type BookingState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      errors?: BookingErrors;
      values?: Partial<BookingFields>;
      /** The chosen time is gone: the page should reload its slots. */
      stale?: boolean;
    };

export const meetingTypes = ["Video call (Google Meet)", "Phone call"] as const;

export type BookingErrors = Partial<Record<keyof BookingFields, string>>;
