/**
 * SERVICES — one entry per solution page at /solutions/<slug>.
 * ---------------------------------------------------------------
 * Write for a business owner, not a developer. Describe what a solution is
 * designed to do; never promise a result. `work` links to case studies in
 * projects.ts — only link work that genuinely demonstrates the service.
 */

export type ServiceGroup = "Capture every customer" | "Run operations smoothly" | "Get found and see results";

export interface Service {
  slug: string;
  name: string;
  group: ServiceGroup;
  icon: "phone" | "calendar" | "code" | "workflow" | "users" | "graduation" | "globe" | "bag" | "chart";
  /** One line for cards. */
  summary: string;
  /** The problem in the owner's words. */
  problem: string;
  /** Three plain steps. */
  howItWorks: [string, string, string];
  whoFor: string[];
  included: string[];
  /** Designed-to statements. Not promises, not numbers. */
  value: string[];
  /** Slugs from projects.ts. */
  work: string[];
  faq: { q: string; a: string }[];
  /** Used in the page title for local search, e.g. "AI receptionists for Minneapolis businesses". */
  seoTitle: string;
}

export const serviceGroups: { name: ServiceGroup; blurb: string }[] = [
  { name: "Capture every customer", blurb: "Answer, book and follow up, even when you're busy." },
  { name: "Run operations smoothly", blurb: "Less repetitive work, more consistent teams." },
  { name: "Get found and see results", blurb: "Be easy to find, and know your numbers." },
];

export const services: Service[] = [
  {
    slug: "ai-receptionists",
    name: "AI receptionists and voice agents",
    group: "Capture every customer",
    icon: "phone",
    summary: "Answer the calls you can't, book appointments and text back anyone you missed.",
    problem:
      "You're with a customer, on a ladder or under a car when the phone rings. Every missed call can be a customer who calls someone else.",
    howItWorks: [
      "We map how you handle calls today: common questions, booking rules, and what must always go to you.",
      "We set up a missed-call text-back first, then an AI receptionist that answers in your voice and hours.",
      "You review call summaries and adjust the script; anything unusual is passed to you.",
    ],
    whoFor: ["Salons and barbershops", "Auto, window tint and detailing shops", "Contractors and home services"],
    included: [
      "Missed-call text-back with quiet hours and opt-out handling",
      "An AI receptionist trained on your services, prices and policies",
      "Booking straight into your calendar or scheduling system",
      "Call summaries and a call-back list",
    ],
    value: [
      "Designed to turn missed calls into booked appointments",
      "Gives customers an answer after hours",
      "Frees you from answering the same questions all day",
    ],
    work: ["salon-booking-ai-receptionist"],
    faq: [
      {
        q: "Will it sound like a robot?",
        a: "Modern voice agents sound natural, and we test them with real calls before going live. Anything the AI isn't sure about is handed to you.",
      },
      {
        q: "Can it speak Vietnamese or Spanish?",
        a: "Many voice platforms support several languages. We test your languages during setup before you commit.",
      },
    ],
    seoTitle: "AI receptionists for Minneapolis businesses",
  },
  {
    slug: "appointment-scheduling",
    name: "Appointment scheduling systems",
    group: "Capture every customer",
    icon: "calendar",
    summary: "Online booking, reminders and confirmations that fit how your business actually runs.",
    problem:
      "Booking by phone eats your day, double-bookings happen, and no-shows leave chairs or bays empty.",
    howItWorks: [
      "We learn your services, durations, staff and the rules you follow today.",
      "We build or configure booking that follows those rules, with reminders customers can answer by text.",
      "You get a simple daily view of who's coming, who hasn't confirmed and who needs a call.",
    ],
    whoFor: ["Salons, barbershops and spas", "Auto and window tint shops", "Consultants and service providers"],
    included: [
      "Online booking that shows real availability",
      "Reminder and confirmation texts",
      "No-show rules you choose",
      "A booking button for your website and Google Business Profile",
    ],
    value: [
      "Designed to reduce no-shows",
      "Lets customers book at any hour",
      "Keeps your existing payment system",
    ],
    work: ["salon-booking-ai-receptionist"],
    faq: [
      {
        q: "Do I have to replace my current website?",
        a: "No. We usually add a Book button to the site you already have.",
      },
    ],
    seoTitle: "Online booking and scheduling for Twin Cities businesses",
  },
  {
    slug: "custom-software",
    name: "Custom software and web applications",
    group: "Run operations smoothly",
    icon: "code",
    summary: "Purpose-built tools for the way your business works, when off-the-shelf software doesn't fit.",
    problem:
      "You've tried apps that almost work, and you're filling the gaps with spreadsheets, paper and memory.",
    howItWorks: [
      "We start with your process and the people who'll use the tool, not with technology.",
      "We design the smallest version that solves the real problem and show it to you early.",
      "We build, test with your team, launch and keep improving.",
    ],
    whoFor: ["Businesses with an unusual workflow", "Owners juggling several apps that don't talk to each other"],
    included: [
      "Discovery and a written plan",
      "A working web app that runs on phones and computers",
      "Secure logins and roles where needed",
      "Hosting, monitoring and ongoing support options",
    ],
    value: [
      "Fits your process instead of forcing a new one",
      "Replaces scattered spreadsheets with one source of truth",
      "Grows with the business in small, tested steps",
    ],
    work: ["restaurant-training-platform", "popup-feedback-giveaway", "salon-booking-ai-receptionist"],
    faq: [
      {
        q: "How do you keep costs reasonable?",
        a: "We build the smallest useful version first and use proven tools under the hood, so you're not paying for features you don't need.",
      },
    ],
    seoTitle: "Custom software for Minneapolis small businesses",
  },
  {
    slug: "business-automation",
    name: "Business process automation",
    group: "Run operations smoothly",
    icon: "workflow",
    summary: "Let your tools pass information to each other so you stop copying and pasting.",
    problem:
      "The same information gets typed into three places, follow-up tasks slip, and admin work spills into your evenings.",
    howItWorks: [
      "We walk through one repetitive process with you, step by step.",
      "We automate the steps that don't need a person, using the tools you already have where possible.",
      "We monitor the automation and tell you if anything ever fails.",
    ],
    whoFor: ["Office-heavy service businesses", "HOA and property management companies", "Real estate professionals"],
    included: [
      "A process map of the work being automated",
      "Automations between your existing tools",
      "Alerts if something needs your attention",
    ],
    value: [
      "Designed to give back hours spent on repetitive admin",
      "Fewer errors from re-typing information",
      "Follow-ups that happen on time, every time",
    ],
    work: [],
    faq: [
      {
        q: "Do I need new software?",
        a: "Often not. We connect what you already use before suggesting anything new.",
      },
    ],
    seoTitle: "Business process automation in the Twin Cities",
  },
  {
    slug: "lead-nurturing-crm",
    name: "Lead nurturing and CRM solutions",
    group: "Capture every customer",
    icon: "users",
    summary: "Capture every inquiry and follow up quickly, automatically.",
    problem:
      "Inquiries come in by phone, text, email and social media, and by the time you follow up, the customer has hired someone else.",
    howItWorks: [
      "We gather every lead source into one simple place.",
      "We set up fast, friendly follow-up messages that sound like you.",
      "You see every lead's status at a glance and know who to call next.",
    ],
    whoFor: ["Real estate professionals", "Contractors and window tint shops", "Any business that quotes before it sells"],
    included: [
      "One inbox or pipeline for all your leads",
      "Automatic first replies and follow-up reminders",
      "A simple view of where every lead stands",
    ],
    value: ["Designed to respond to new leads within minutes", "No inquiry falls through the cracks"],
    work: ["review-radar"],
    faq: [
      {
        q: "Will I have to learn a complicated CRM?",
        a: "No. We set up only what you need and keep the screens simple.",
      },
    ],
    seoTitle: "Lead follow-up and CRM setup for Minneapolis businesses",
  },
  {
    slug: "employee-training",
    name: "Employee training platforms",
    group: "Run operations smoothly",
    icon: "graduation",
    summary: "Consistent onboarding on employees' own phones, in their language, with progress you can see.",
    problem:
      "Every new hire is trained differently depending on who's on shift, and you can't tell who actually learned what.",
    howItWorks: [
      "We turn your procedures into short lessons, using your videos and your words.",
      "Employees sign in on their phones and work through assigned lessons in order.",
      "Managers see progress by person and location, and sign off on hands-on skills.",
    ],
    whoFor: ["Restaurants and food service", "Multi-location teams", "Businesses with seasonal hiring"],
    included: [
      "Invite-only employee sign-in",
      "Video and reading lessons with progress tracking",
      "Multiple languages",
      "Manager dashboards",
    ],
    value: [
      "Designed to give every new hire the same training",
      "Less of managers' time spent repeating the basics",
      "A clear record of completed training",
    ],
    work: ["restaurant-training-platform"],
    faq: [
      {
        q: "Who owns our training videos?",
        a: "You do. Your content and your employees' data stay yours.",
      },
    ],
    seoTitle: "Employee training platforms for restaurants and small businesses",
  },
  {
    slug: "website-development",
    name: "Website development",
    group: "Get found and see results",
    icon: "globe",
    summary: "Fast, modern websites that turn visitors into calls, bookings and quote requests.",
    problem:
      "Your website is outdated, slow on phones, or doesn't connect to how customers actually book or buy.",
    howItWorks: [
      "We learn who your customers are and what you want them to do on your site.",
      "We design and build a fast, mobile-first site in your brand.",
      "We connect it to booking, ordering or quotes, and set you up on Google.",
    ],
    whoFor: ["Every small business", "Businesses that rely on referrals and want to be found"],
    included: [
      "Design and build, mobile-first",
      "Local search basics: titles, Google Business Profile guidance, structured data",
      "Connections to booking, ordering or a quote form",
      "Easy updates and ongoing support options",
    ],
    value: [
      "Designed to make it easy for customers to contact or book you",
      "Loads fast on phones",
      "Helps you show up in local searches",
    ],
    work: ["electrician-website-concept"],
    faq: [
      {
        q: "Can I update it myself?",
        a: "Yes. We set it up so common changes are simple, and we're there for anything bigger.",
      },
    ],
    seoTitle: "Website development for Minneapolis small businesses",
  },
  {
    slug: "online-ordering",
    name: "Online ordering systems",
    group: "Capture every customer",
    icon: "bag",
    summary: "Take orders online through the systems you already use, before building anything custom.",
    problem:
      "Phone orders tie up staff, third-party apps take a big cut, and your menu lives in several places.",
    howItWorks: [
      "We look at what you already use, like Toast, Square or Clover.",
      "We connect online ordering to it, or set it up properly if it's unused.",
      "We add ordering to your website and Google listing.",
    ],
    whoFor: ["Restaurants and cafes", "Bakeries and pop-ups", "Food trucks"],
    included: [
      "A review of your current ordering setup",
      "Online ordering connected to your existing system",
      "Ordering buttons on your website and Google Business Profile",
    ],
    value: ["Designed to take orders without extra phone time", "Keeps orders in the system your kitchen already uses"],
    work: [],
    faq: [
      {
        q: "Will you replace my point-of-sale system?",
        a: "Almost never. Connecting to what you have is usually the simplest and cheapest fix.",
      },
    ],
    seoTitle: "Online ordering setup for Twin Cities restaurants",
  },
  {
    slug: "business-intelligence",
    name: "Business intelligence and reporting",
    group: "Get found and see results",
    icon: "chart",
    summary: "A simple dashboard of the numbers that matter, so decisions don't rely on gut feel.",
    problem:
      "Your data is spread across your register, booking system and spreadsheets, and pulling it together takes hours you don't have.",
    howItWorks: [
      "We agree on the handful of numbers that actually drive your business.",
      "We pull them together automatically from the tools you already use.",
      "You get a clear dashboard, and plain-language recommendations where they help.",
    ],
    whoFor: ["Owners who want to see the business at a glance", "Multi-location businesses"],
    included: [
      "A short list of the numbers that matter",
      "Automatic data collection",
      "A simple dashboard for phone and computer",
    ],
    value: ["Designed to make trends visible early", "Decisions based on facts, not memory"],
    work: ["popup-feedback-giveaway", "review-radar"],
    faq: [
      {
        q: "Do I need clean data to start?",
        a: "No. We start with what you have and improve it as we go.",
      },
    ],
    seoTitle: "Business dashboards and reporting for small businesses",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
