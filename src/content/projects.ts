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
 */
export const projects: Project[] = [
  {
    slug: "ten-man-fantasy-football",
    title: "10-Man Fantasy Football League",
    tagline: "An original league concept with its own rules and challenges, turned into a deployed app.",
    category: "Leagues & Competition",
    status: "Live",
    icon: "trophy",
    featured: true,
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
    slug: "microdough-cookie-club",
    title: "Microdough Cookie Club",
    tagline: "A QR-code feedback and giveaway app for a local cookie pop-up.",
    category: "Small Business",
    status: "Live",
    icon: "cookie",
    featured: true,
    overview:
      "A mobile-first app for Microdough (@micro.dough), a small-batch cookie business that sells at pop-ups. Customers scan a QR code to rate the cookies they tried and enter to win a free six-pack. The owner gets a dashboard that turns that feedback into menu decisions.",
    // DRAFT — confirm or rewrite in your own words.
    problem:
      "At a pop-up, feedback is mostly smiles and passing comments, which is hard to act on. The owner wanted to know which cookies people would actually buy again, what to bake next, and to run a fair giveaway that rewards people for answering.",
    role:
      "Builder. I designed, built, tested, and deployed the app for the owner using AI-assisted development.",
    solution:
      "Customers get a quick tasting card on their phone. The owner gets pop-up and flavor management, a leaderboard, a menu planner, printable QR signs, and a winner drawing that picks one six-pack winner per pop-up.",
    focusAreas: [
      "Designing for a 30-second interaction at a busy pop-up table",
      "Turning raw ratings into clear menu decisions for a small business owner",
      "Building a giveaway that is fair, auditable, and respects privacy",
    ],
    features: [
      "QR-code tasting card: 1–5 star ratings and \"would you buy again?\" for each cookie",
      "Favorite-cookie vote, \"what should I bake next?\" suggestions, and comments",
      "Optional entry for a free six-pack, with one winner drawn per pop-up",
      "Menu planner that sorts cookies into \"bring every time\", \"keep in rotation\", \"save for later\", \"rethink\", or \"needs more tastings\"",
      "Leaderboard ranked by a fair score, so a cookie with two 5-star ratings doesn't outrank one with fifty",
      "Printable QR signs for every pop-up, plus CSV export of feedback",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Neon Postgres", "Drizzle ORM", "Vercel", "GitHub"],
    challenges: [
      "Making the winner drawing trustworthy: the database refuses a second winner for the same pop-up, and every draw is recorded in a log that can't be edited.",
      "Keeping customers anonymous: survey answers are stored separately from giveaway entries, which are the only place personal details live.",
      "Ranking fairly with few ratings: new cookies start from a neutral score so one early 5-star rating can't put them at the top.",
    ],
    // DRAFT — confirm these match what you took away.
    lessons: [
      "A small business owner needs answers more than charts, so the menu planner sorts every cookie into a plain-language group.",
      "Reliable beats clever: admin pages reload fully after each action, because the faster in-place update was unreliable in testing.",
    ],
    screenshots: [],
    liveUrl: "https://microdoughcookieclub.vercel.app",
    repoUrl: "",
  },
  {
    // DRAFT — confirm LU's is comfortable being named publicly before deploying this.
    slug: "lus-academy",
    title: "LU's Academy",
    tagline: "A training app for LU's Sandwiches: new-hire video lessons, employee logins, and progress tracking.",
    category: "Small Business",
    status: "In development",
    icon: "academy",
    featured: true,
    overview:
      "A mobile-first training platform for LU's Sandwiches, a Vietnamese sandwich shop in Minneapolis with several locations. New hires sign in on their phone, watch short video lessons in their language, and managers can see who has completed what.",
    problem:
      "Training new restaurant staff across multiple locations usually depends on whoever is on shift. LU's wanted consistent onboarding that employees could do on their phones, in English, Vietnamese, or Spanish, with a clear record of progress for managers.",
    role:
      "Builder and product lead. I ran discovery with the owner to make the key decisions, from how employees sign in to which languages to support, then designed the system and am building it in phases with AI-assisted development.",
    solution:
      "An invite-only web app. Managers send a QR-code invite, the new hire verifies their phone number, and they land on a personal dashboard of assigned courses. Video lessons track real watch time, and managers see progress for their location.",
    focusAreas: [
      "Discovery with a real business owner, turning conversations into documented decisions",
      "Designing for a multilingual workforce on their own phones",
      "Security and data ownership: each business's employees and videos stay private to that business",
      "Building in phases so the foundation is solid before features are added",
    ],
    features: [
      "Invite-only sign-in with a QR code and phone verification. There's no public sign-up.",
      "Owner, manager, and employee roles across multiple locations",
      "English, Vietnamese, and Spanish interface",
      "Private video lessons with progress tracking that can't be skipped ahead",
      "Courses that unlock in order, plus employee and manager dashboards",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Supabase", "Twilio Verify", "Vercel"],
    challenges: [
      "Text-message sign-in requires carrier compliance approval before codes can reach US phones, so launch depends on an outside approval process.",
      "Translations need review by native speakers before employees rely on them.",
      "Making progress honest: the app only counts a video as watched when real time has passed, not when someone drags to the end.",
    ],
    // DRAFT — confirm these match what you took away.
    lessons: [
      "Documenting every discovery decision means each build choice traces back to something the owner agreed to.",
      "For a real business, a tested foundation comes before a fast demo.",
    ],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
  },
  {
    slug: "momentum",
    title: "Momentum",
    tagline: "A personal workout log designed to make tracking fitness organized and easy to stick with.",
    category: "Health & Wellness",
    status: "",
    icon: "dumbbell",
    featured: true,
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
    category: "Leagues & Competition",
    status: "",
    icon: "users",
    featured: true,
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
    category: "Leagues & Competition",
    status: "",
    icon: "flag",
    featured: true,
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
    category: "Health & Wellness",
    status: "Private",
    icon: "heart",
    featured: true,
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
