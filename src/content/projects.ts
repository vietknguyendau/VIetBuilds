import type { Project } from "./types";

/**
 * PROJECTS
 * ---------------------------------------------------------------
 * Copy here is written only from what you've told me about each app.
 * Fields left empty ("" or []) are yours to fill in — they render as
 * TODO hints in development and are hidden in production.
 *
 * Rules of thumb (keeps the site credible):
 *  - Only list features the app really has.
 *  - Only list technologies you've verified that project uses.
 *  - No user counts, performance numbers, or results unless they're real.
 *  - Only link public repos and public demos.
 *  - Clients are described generically. Never use a client's name or logo
 *    without their written permission.
 *
 * Order matters: client work first, then concepts and tools, then personal projects.
 */
export const projects: Project[] = [
  {
    slug: "salon-booking-ai-receptionist",
    title: "Salon Booking & AI Receptionist",
    tagline: "Online booking, reminders and missed-call text-back for a busy barbershop, so the owner can keep cutting hair.",
    category: "Client work",
    status: "In development",
    statusNote: "The trial version is built and tested. It becomes an active pilot once the owner starts using it day to day.",
    client: "A Minneapolis barbershop and salon",
    icon: "scissors",
    featured: true,
    services: ["ai-receptionists", "appointment-scheduling", "custom-software"],
    overview:
      "A booking and front-desk system for a two-chair barbershop and salon. Customers book online in a couple of taps, get a reminder the day before, and anyone whose call goes unanswered gets a text back. The owner sees the day at a glance, including who hasn't confirmed and who needs a call back.",
    problem:
      "The owner is usually mid-haircut when the phone rings. Calls get missed, booking happens by phone, and no-shows cost real money. She wanted online booking and an easier way to message customers, without changing the payment system she already uses.",
    role:
      "Consultant and builder. I sat down with the owner to understand her goals, services and no-show problem, recommended reminders and a no-show rule instead of taking deposits, and designed and built the system with AI-assisted development.",
    solution:
      "A booking system built around how the shop actually works: men's cuts first, a 10-minute time grid, day-before reminder texts customers can answer with one letter, and a simple daily view. Payments stay on the shop's existing system. An AI voice receptionist is planned as a one-month trial.",
    focusAreas: [
      "Discovery first: the owner's goals and daily routine shaped every feature",
      "Recommending the simplest fix: reminders and a no-show rule instead of deposits",
      "Keeping what already works: her payment system and website stay as they are",
    ],
    features: [
      "One-tap booking that shows the next open time for the most popular service",
      "Daily view with a goal tracker, unconfirmed appointments and a call-back list",
      "Day-before reminder texts: reply C to confirm or R to reschedule",
      "Text-back for missed calls, with quiet hours and opt-out respected",
      "A no-show rule: after two no-shows, customers call to book instead",
      "Double-booking blocked at the database level",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "Twilio", "Vercel"],
    challenges: [
      "Business text messaging in the US requires carrier registration before reminders can go out, so launch depends on an outside approval.",
      "Deposits were the owner's first idea; reminders plus a no-show rule solve the same problem without adding payment processing.",
    ],
    lessons: [
      "The best solution is often smaller than the first request. Listening for the real goal (fewer empty chairs) led to a simpler system.",
    ],
    intendedOutcomes: [
      "Fewer no-shows",
      "More appointments booked online instead of by phone",
      "Fewer missed calls turning into lost customers",
    ],
    verifiedResults: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "restaurant-training-platform",
    title: "Restaurant Training Platform",
    tagline: "New-hire video lessons, employee logins and progress tracking for a multi-location restaurant.",
    category: "Client work",
    status: "In development",
    statusNote: "Sign-in and the employee experience are built. Text-message sign-in is waiting on carrier approval.",
    client: "A multi-location Minneapolis restaurant",
    icon: "academy",
    featured: true,
    services: ["employee-training", "custom-software"],
    overview:
      "A mobile-first training platform for a restaurant with several locations. New hires sign in on their own phone, watch short video lessons in English, Vietnamese or Spanish, and managers see who has completed what.",
    problem:
      "Training new restaurant staff across several locations depended on whoever was on shift. The owner wanted consistent onboarding employees could do on their phones, in their language, with a clear record of progress for managers.",
    role:
      "Consultant, product lead and builder. I ran discovery with the owner to settle how employees sign in, which languages to support and who signs off on training, then designed the system and am building it in phases.",
    solution:
      "An invite-only web app. A manager shares a QR-code invite, the new hire verifies their phone number, and they land on a personal list of assigned courses. Video lessons track real watch time, and managers see progress for their location.",
    focusAreas: [
      "Discovery with a real business owner, with every decision written down",
      "Designing for a multilingual workforce on their own phones",
      "Privacy: each business's employees and videos stay private to that business",
    ],
    features: [
      "Invite-only sign-in with a QR code and phone verification",
      "Owner, manager and employee roles across multiple locations",
      "English, Vietnamese and Spanish interface",
      "Private video lessons whose progress can't be skipped ahead",
      "Courses that unlock in order, plus employee and manager dashboards",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Supabase", "Twilio Verify", "Vercel"],
    challenges: [
      "Text-message sign-in needs carrier compliance approval before codes reach US phones.",
      "Translations need native-speaker review before employees rely on them.",
    ],
    lessons: [
      "Writing down each discovery decision means every build choice traces back to something the owner agreed to.",
    ],
    intendedOutcomes: [
      "Every new hire gets the same training, at every location",
      "Managers spend less time re-explaining the basics",
      "A clear record of who has finished which training",
    ],
    verifiedResults: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "popup-feedback-giveaway",
    title: "Pop-up Feedback & Giveaway App",
    tagline: "A QR-code tasting survey and fair giveaway that turns pop-up customers' opinions into menu decisions.",
    category: "Client work",
    status: "Live",
    client: "A Twin Cities cookie pop-up",
    icon: "cookie",
    featured: true,
    services: ["business-intelligence", "custom-software"],
    overview:
      "A mobile-first app for a small-batch cookie business that sells at pop-ups. Customers scan a QR code, rate the cookies they tried and can enter to win a free six-pack. The owner gets a dashboard that turns the feedback into menu decisions.",
    problem:
      "At a pop-up, feedback is mostly smiles and passing comments, which is hard to act on. The owner wanted to know which cookies people would buy again and what to bake next, and to reward people fairly for answering.",
    role: "Builder. I designed, built, tested and deployed the app for the owner using AI-assisted development.",
    solution:
      "A 30-second tasting card on the customer's phone, plus an owner dashboard with a menu planner, a leaderboard, printable QR signs and an audited drawing that picks one winner per pop-up.",
    focusAreas: [
      "Designing for a 30-second interaction at a busy table",
      "Turning raw ratings into plain-language menu decisions",
      "A giveaway that is fair, auditable and respects privacy",
    ],
    features: [
      "QR tasting card: 1–5 stars and \"would you buy again?\" per cookie",
      "Favorite vote, \"bake next\" suggestions and comments",
      "Optional entry for a free six-pack, one winner per pop-up",
      "Menu planner that sorts each cookie into bring every time, keep in rotation, save for later, rethink, or needs more tastings",
      "Leaderboard ranked by a fair score, so two early 5-star ratings can't top fifty",
      "Printable QR signs and CSV export",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Neon Postgres", "Drizzle ORM", "Vercel"],
    challenges: [
      "A trustworthy drawing: the database refuses a second winner for the same pop-up, and every draw is logged permanently.",
      "Anonymous surveys: answers are stored separately from giveaway entries, the only place personal details live.",
    ],
    lessons: [
      "A small business owner needs answers more than charts, so every cookie gets a plain-language recommendation.",
    ],
    intendedOutcomes: [
      "Know which cookies to bring to every pop-up",
      "Hear what customers want baked next",
      "Grow a list of customers who opted in",
    ],
    verifiedResults: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "review-radar",
    title: "Review Radar",
    tagline: "Business intelligence that turns public information into evidence-based opportunity reports.",
    category: "Concepts & tools",
    status: "Internal tool",
    statusNote: "Used by VietBuilds internally. It isn't offered as a product.",
    icon: "radar",
    featured: true,
    services: ["business-intelligence", "lead-nurturing-crm"],
    overview:
      "An internal research tool. It looks at publicly available information about Twin Cities businesses, such as their Google listing and website, and highlights where practical technology could help, with the evidence for every finding.",
    problem:
      "Good recommendations start with facts. Before talking to a business, I want to understand what's already in place, so I suggest the simplest fix rather than something it doesn't need.",
    role: "Founder and builder. I designed the scoring and evidence rules and built the tool for my own use.",
    solution:
      "A pipeline that finds businesses by area and industry, checks their public website (respecting each site's crawling rules), detects the tools already in use, and records each opportunity as verified, inferred or needing confirmation.",
    focusAreas: [
      "Evidence first: every finding shows its source and how certain it is",
      "\"Missing\" isn't the same as \"a gap\": unknowns stay unknown until confirmed",
      "Recommend connecting to tools a business already uses before building anything new",
    ],
    features: [
      "Search by area and industry across the Twin Cities",
      "Website check that respects robots.txt and detects booking, ordering and website platforms",
      "Opportunity findings labeled verified, inferred or needs confirmation",
      "Separate reputation and digital scores, each with a confidence level",
      "Pipeline, notes and cost tracking with a daily safety limit",
    ],
    technologies: ["Next.js", "TypeScript", "Neon Postgres", "Google Places API", "Vercel"],
    challenges: ["Keeping costs predictable: usage is logged and capped daily, and recent website checks are reused."],
    lessons: ["Being explicit about certainty makes recommendations more trustworthy."],
    intendedOutcomes: ["Better-prepared conversations with business owners", "Recommendations that start from what a business already has"],
    verifiedResults: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    // DRAFT — fill in what the demo includes. It was a pitch demo, not client work:
    // never show the real company's name or branding here.
    slug: "electrician-website-concept",
    title: "Electrician Website Concept",
    tagline: "A website concept for a commercial electrical contractor, built as a demo.",
    category: "Concepts & tools",
    status: "Concept",
    statusNote: "A demo made to show what's possible. It wasn't commissioned, and no company is named.",
    icon: "zap",
    featured: false,
    services: ["website-development"],
    overview:
      "A website concept for a commercial electrical contractor, built to show a business owner what a modern site for their company could look like.",
    problem:
      "Many commercial service businesses run on referrals with an outdated website or none at all, which makes it harder for new customers to find them and ask for a quote.",
    role: "Designer and builder of the demo.",
    solution: "A modern, mobile-friendly website concept tailored to a commercial contractor.",
    focusAreas: [
      "Showing instead of telling: a working demo before any commitment",
      "Designing for a commercial audience that needs credibility and a fast way to ask for a quote",
    ],
    features: [],
    technologies: ["Next.js", "Vercel"],
    challenges: [],
    lessons: [],
    intendedOutcomes: [],
    verifiedResults: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "ten-man-fantasy-football",
    title: "10-Man Fantasy Football League",
    tagline: "An original league concept with its own rules and challenges, turned into a deployed app.",
    category: "Personal projects",
    status: "Live",
    icon: "trophy",
    featured: false,
    overview:
      "A fantasy football competition built around a creative 10-person league concept — with its own rules, challenges, and season-long experiences that standard fantasy platforms weren't designed to handle.",
    problem:
      // DRAFT — confirm or rewrite in your own words.
      "The league was built around custom rules, challenges, and experiences that standard fantasy platforms aren't designed for. Bringing the concept to life meant building something purpose-made.",
    role:
      "Concept owner and builder. I defined the league format, translated each custom rule into application behavior, designed the experience, and built and deployed it using AI-assisted development.",
    solution:
      "A purpose-built application where the league's unique rules are part of the product itself, so members can engage with the competition the way it was meant to be played.",
    focusAreas: [
      "Product ideation — shaping a loose idea into a defined product",
      "Translating custom league rules into clear application logic",
      "Designing an experience that keeps league members engaged",
      "Iterative development: build, gather feedback, refine",
    ],
    features: [],
    technologies: [],
    challenges: [],
    lessons: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "momentum",
    title: "Momentum",
    tagline: "A personal workout log designed to make tracking fitness organized and easy to stick with.",
    category: "Personal projects",
    status: "",
    icon: "dumbbell",
    featured: false,
    overview:
      "Momentum is a personal workout logging application built to make fitness tracking more organized, engaging, and convenient.",
    problem:
      // DRAFT — confirm or rewrite in your own words.
      "I wanted a more organized, engaging, and convenient way to track my own workouts — so I built one.",
    role:
      "Builder and primary user. I identified the problem from my own routine, designed the workflow, and built the app with AI-assisted development.",
    solution:
      "A focused workout logging app designed to make fitness tracking more organized, engaging, and convenient.",
    focusAreas: [
      "Solving a personal, everyday problem with software",
      "Designing for convenience in everyday use",
      "Building useful software for a real routine",
    ],
    features: [],
    technologies: [],
    challenges: [],
    lessons: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "chump-and-hero",
    title: "Chump & Hero",
    tagline: "A custom bowling league competition that brings an original competitive concept to life.",
    category: "Personal projects",
    status: "",
    icon: "users",
    featured: false,
    overview:
      "Chump & Hero is a custom bowling league competition application built to bring an original competitive concept to life.",
    problem:
      // DRAFT — confirm or rewrite in your own words.
      "Chump & Hero started as an original competition concept for a bowling league. Standard league tools weren't built for it, so bringing it to life needed a dedicated application.",
    role:
      "Concept creator and builder. I designed the competition mechanics and the experience around them, then built the application with AI-assisted development.",
    solution:
      "An application built around the Chump & Hero concept, designed to make the competition engaging for the whole league community.",
    focusAreas: [
      "Gamification — designing mechanics that are simple and fun",
      "Community engagement within an existing league",
      "End-to-end product development from concept to working app",
    ],
    features: [],
    technologies: [],
    challenges: [],
    lessons: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "golf-league-management",
    title: "Golf League Management",
    tagline: "A custom app to organize a golf league and make the experience smoother for everyone.",
    category: "Personal projects",
    status: "",
    icon: "flag",
    featured: false,
    overview:
      "A custom application designed to organize and improve the golf league experience — for the people running it and the people playing in it.",
    problem:
      // DRAFT — confirm or rewrite in your own words.
      "Running a league involves a lot of moving parts. A custom app built around how the league actually works makes it easier to organize and to enjoy.",
    role:
      "Builder. I mapped the league's workflows, designed how the app should support them, and built it with AI-assisted development.",
    solution:
      "A dedicated league tool that brings organization into one place and makes the league easier to run and enjoy.",
    focusAreas: [
      "Workflow design — mapping how a league actually operates",
      "League organization and coordination",
      "User experience for organizers and players",
    ],
    features: [],
    technologies: [],
    challenges: [],
    lessons: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "family-health-tracker",
    title: "Family Health Tracker",
    tagline: "A private app built to support my growing family.",
    category: "Personal projects",
    status: "Private",
    icon: "heart",
    featured: false,
    isPrivate: true,
    privacyNote:
      "This is a private application. To protect my family's privacy, no screenshots, data, or detailed features are shared publicly.",
    overview:
      "A private application I built to help support my growing family in everyday life.",
    problem:
      "Some of the most meaningful problems to solve are the ones closest to home. I wanted a simple, private tool that fit my family's needs.",
    role:
      "Builder. I designed and built the application with AI-assisted development, with privacy treated as a first-class requirement.",
    solution:
      "A private, purpose-built tool for my family — a reminder that useful technology doesn't have to be big to be meaningful.",
    focusAreas: [
      "Creating meaningful technology for everyday life",
      "Designing with privacy as a core requirement",
      "Keeping a personal tool simple and dependable",
    ],
    features: [],
    technologies: [],
    challenges: [],
    lessons: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
];

export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
