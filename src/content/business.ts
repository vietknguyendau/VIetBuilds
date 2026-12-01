/**
 * VietBuilds — brand and homepage copy.
 * Edit the words here; the components pick them up.
 */

export const brand = {
  name: "VietBuilds",
  founder: "Viet Nguyen-Dau",
  founderTitle: "Founder & AI Solutions Architect",
  tagline: "Built for business. Powered by intelligence.",
  mission:
    "Help businesses solve real operational problems through practical technology, custom software and intelligent automation.",
  area: "Minneapolis · Serving the Twin Cities",
  areaServed: ["Minneapolis", "St. Paul", "Twin Cities", "Minnesota"],
  /**
   * External scheduling link (only if you ever switch away from the built-in /book page).
   * Leave "" to use /book, which is shown once Google Calendar is connected.
   */
  bookingUrl: "",
};

/**
 * Built-in booking page (/book). Availability comes from your Google Calendar:
 * any busy event blocks the slot. Times are in `timeZone`.
 * Days: 0 = Sunday … 6 = Saturday. Each day lists ["start", "end"] windows (24-hour "HH:MM").
 */
export const booking = {
  title: "Free 30-minute consultation",
  durationMinutes: 30,
  /** Gap kept free before and after other events on your calendar. */
  bufferMinutes: 15,
  /** How far apart start times are offered. */
  stepMinutes: 30,
  /** Earliest bookable time, counted from now. */
  minNoticeHours: 12,
  /** How many days ahead people can book. */
  daysAhead: 14,
  timeZone: "America/Chicago",
  timeZoneLabel: "Central Time",
  hours: {
    1: [["12:00", "13:00"], ["17:30", "19:30"]],
    2: [["12:00", "13:00"], ["17:30", "19:30"]],
    3: [["12:00", "13:00"], ["17:30", "19:30"]],
    4: [["12:00", "13:00"], ["17:30", "19:30"]],
    5: [["12:00", "13:00"]],
    6: [["09:00", "12:00"]],
  } as Record<number, [string, string][]>,
};

export const hero = {
  eyebrow: "AI Solutions · Custom Software · Business Automation",
  headline: ["Your business has challenges.", "We build the solutions."],
  supporting:
    "We help businesses save time, capture more opportunities and simplify operations through practical software and intelligent automation.",
  primaryCta: "Book a free consultation",
  secondaryCta: "Explore our work",
};

/** Problem → solution pairs. `service` is a slug from services.ts. */
export const challenges: { problem: string; solution: string; service: string }[] = [
  {
    problem: "Missing customer calls while you work",
    solution: "An AI receptionist that answers, books and texts back",
    service: "ai-receptionists",
  },
  {
    problem: "Losing leads because follow-up is slow",
    solution: "Automatic follow-up and a simple CRM",
    service: "lead-nurturing-crm",
  },
  {
    problem: "Hours lost to manual scheduling",
    solution: "Online booking with automatic reminders",
    service: "appointment-scheduling",
  },
  {
    problem: "Every new hire trained differently",
    solution: "Phone-friendly training with progress tracking",
    service: "employee-training",
  },
  {
    problem: "Buried in repetitive admin work",
    solution: "Automations that move information for you",
    service: "business-automation",
  },
  {
    problem: "An outdated website and disconnected software",
    solution: "A modern site connected to how you book and sell",
    service: "website-development",
  },
  {
    problem: "Running the business without clear numbers",
    solution: "A simple dashboard of what matters",
    service: "business-intelligence",
  },
];

/** The engagement process. A true sequence, so it's numbered on the page. */
export const process: { step: string; body: string }[] = [
  { step: "Discovery", body: "Understand your business, your people and the problem worth solving." },
  { step: "Strategy", body: "Agree on the simplest solution and what success looks like." },
  { step: "Design", body: "Map the workflow and screens, and review them with you early." },
  { step: "Development", body: "Build it with modern tools, in small, tested steps." },
  { step: "Testing", body: "Check it with real scenarios, and with your team where possible." },
  { step: "Implementation", body: "Launch it, connect it to your tools and train your team." },
  { step: "Ongoing support", body: "Monitor, improve and adapt as your business grows." },
];

export const whyVietBuilds = {
  headline: "I understand business owners because I am one.",
  intro:
    "VietBuilds is founder-led: you work directly with Viet, from the first conversation to launch. Business first, technology second.",
  strengths: [
    { title: "Consultative sales", body: "I ask questions before I propose anything." },
    { title: "Business development", body: "I think about growth, not just features." },
    { title: "Entrepreneurship", body: "I run my own business, so I know what's at stake." },
    { title: "Business operations", body: "Customer service, finances, vendors: I've done the work." },
    { title: "AI-assisted development", body: "Modern tools let me build real software quickly and carefully." },
    { title: "Customer relationships", body: "I'm in it for the long term, not a one-time sale." },
    { title: "Creative problem-solving", body: "The best fix is often smaller and simpler than expected." },
  ],
};
