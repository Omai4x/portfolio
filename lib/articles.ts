/**
 * Articles (English). Every fact here comes from the projects themselves:
 * lib/projects.ts and the project repositories. Keep it that way.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  project: string; // project slug
  tags: string[];
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "building-hellena-hms",
    title: "Building Hellena HMS: one system for a whole hospital",
    description:
      "How I built the hospital management system that runs Hellena Hospital, from admission to billing, with Next.js, Convex and a role for every department.",
    date: "2026-12-09",
    project: "hellena-hms",
    tags: ["Next.js", "Convex", "Healthcare", "Architecture"],
    body: [
      {
        type: "p",
        text: "Hellena HMS is the hospital management system that runs Hellena Hospital. Staff work in one app across clinical records, nursing, the laboratory, radiology, the pharmacy, admissions, surgery, billing and reporting, and patients get a portal of their own. I was the lead engineer.",
      },
      { type: "h", text: "One codebase, two audiences" },
      {
        type: "p",
        text: "The staff app and the patient portal live in the same Next.js codebase. They share the same data model and the same rules about who may see what, so a change to how a lab result is stored reaches both sides at once instead of drifting apart.",
      },
      {
        type: "p",
        text: "Convex is the backend and database. It is real-time by default: when the laboratory publishes a result or the pharmacy dispenses a drug, every screen that shows that record updates on its own. In a hospital, where several departments touch the same patient within minutes, nobody should have to refresh a page to see the latest state.",
      },
      { type: "h", text: "A role for every department" },
      {
        type: "p",
        text: "Access is role-based, with a role per department. A nurse, a pharmacist and a cashier each see the parts of the record they need for their job, and the checks run on the server rather than trusting the interface to hide things. Sign-in is handled by Clerk.",
      },
      {
        type: "p",
        text: "Software only helps if people can use it on a busy shift, so every role ships with a step-by-step guide and an illustrated PDF manual. Handover documentation is part of the product, not an afterthought.",
      },
      { type: "h", text: "Planning for the bad day" },
      {
        type: "p",
        text: "A hospital cannot stop because a system is down. Alongside the main app there is a standalone disaster-recovery console, deployed on its own subdomain, so recovery tools stay reachable even when the main application is the thing that needs fixing.",
      },
      { type: "h", text: "How the code is organised" },
      {
        type: "list",
        items: [
          "A pnpm and Turborepo monorepo, so the apps and shared packages build and test together.",
          "Shared Zod schemas describe the data once and validate it on both sides of every request.",
          "TypeScript end to end, from the database functions to the interface.",
          "Tests with Vitest and convex-test cover the backend logic, including the permission rules.",
        ],
      },
      { type: "h", text: "What I'd tell anyone building one" },
      {
        type: "p",
        text: "Model the departments and their permissions before drawing a single screen, make every update real-time, and write the manuals while you build, not after. The result is live today at portal.hellenahospital.com.",
      },
    ],
  },
  {
    slug: "building-vault-without-a-mac",
    title: "Vault: a private finance app for Android and iPhone, built without a Mac",
    description:
      "How I'm building Vault, an offline-first personal finance app, natively in Kotlin and Swift from a Linux laptop, with shared money rules both apps must pass.",
    date: "2026-12-09",
    project: "vault",
    tags: ["Kotlin", "Swift", "Offline-first", "Privacy"],
    body: [
      {
        type: "p",
        text: "Vault is a personal finance app that shows exactly where your money is and where it goes, across cash, bank and mobile money, in currencies such as the West African CFA franc (XOF) and the Nigerian naira (NGN). It has no cloud, no accounts and no analytics. It is native on both Android and iPhone, and it is still in development.",
      },
      { type: "h", text: "Native on both platforms, from Linux" },
      {
        type: "p",
        text: "The Android app is written in Kotlin and the iPhone app in Swift. I don't use a Mac: I build on a ThinkPad running Linux, and the iOS app is compiled with xtool, which builds iOS apps with Swift Package Manager on Linux. There is no iOS Simulator on Linux, so every iPhone build is tested on a real device.",
      },
      { type: "h", text: "Money is never a floating-point number" },
      {
        type: "p",
        text: "Every amount is stored as an integer in the currency's smallest unit. The CFA franc has no decimal places and the naira has two, so 1,500 XOF is stored as 1500 and ₦1,500.50 as 150050. Floating point is never used for money, because rounding errors are exactly the kind of bug a finance app cannot have.",
      },
      {
        type: "p",
        text: "Each account has one currency and totals are shown per currency. Vault never converts money behind your back: a transfer between two currencies records both amounts, exactly as the user entered them.",
      },
      { type: "h", text: "One contract, two apps" },
      {
        type: "p",
        text: "Two separate codebases can easily disagree about a balance. To prevent that, the money rules are written down as a shared set of test fixtures, and both the Kotlin and the Swift apps must pass every one of them. If the rules change, the fixtures change first, and both apps follow.",
      },
      { type: "h", text: "Private by design" },
      { type: "p", text: "Privacy is a rule of the project, not a setting:" },
      {
        type: "list",
        items: [
          "Everything stays on the device and works fully offline.",
          "The only network feature is live exchange rates, and it is opt-in.",
          "The app is designed to lock with Face ID or a fingerprint, with a passcode as a fallback, and to hide its content in the app switcher.",
          "Backups are encrypted, passphrase-protected files the user exports, and a backup made on one platform restores on the other.",
        ],
      },
      { type: "h", text: "What version one covers" },
      {
        type: "p",
        text: "Accounts, income and expenses, transfers, categories, monthly budgets that warn at 80% and 100%, debts and lending with partial repayments, savings goals and monthly reports. It speaks English and French from day one, and every non-trivial technical decision is recorded in the repository so the reasoning is never lost.",
      },
    ],
  },
  {
    slug: "riche-ou-rien-whatsapp-showroom",
    title: "Riche ou Rien: turning social-media visitors into WhatsApp orders",
    description:
      "How I designed and built a bilingual digital showroom for a Cotonou fashion brand, where customers browse online and order on WhatsApp.",
    date: "2026-12-09",
    project: "riche-ou-rien",
    tags: ["Next.js", "Convex", "E-commerce", "WhatsApp"],
    body: [
      {
        type: "p",
        text: "Riche ou Rien is a fashion brand in Cotonou. People discover it on social media, and the website is built to turn that visit into a WhatsApp order rather than send people through a long checkout. It is a digital showroom, and I handled the design and the engineering.",
      },
      { type: "h", text: "Built for the phone in someone's hand" },
      {
        type: "p",
        text: "Visitors come from social-media links, usually on a phone, so the showroom is designed mobile first. It is bilingual, in French and English, and lets people browse collections and products, then continue to WhatsApp with their choice instead of filling in a long checkout.",
      },
      { type: "h", text: "A back office the team actually runs" },
      {
        type: "p",
        text: "Behind the showroom is a private staff area where the team runs the business: a dashboard and analytics, orders, customers and requests, products, collections and categories, the site's content and stories, delivery settings, the team and an activity log.",
      },
      {
        type: "p",
        text: "There are two roles, admin and staff. Admins can do everything; staff handle orders, customers, requests and catalogue drafts. The role is checked on the server for every page and checked again by Convex for every piece of data, so hiding a button is never the only protection.",
      },
      { type: "h", text: "Fast to use, fast to load" },
      {
        type: "list",
        items: [
          "Saving in the back office never reloads the page; the public site's caches refresh in the background.",
          "Back-office data is cached between pages, so moving around the dashboard feels instant.",
          "Product photos are served through Cloudinary in the right size for each screen.",
          "Motion comes from Framer Motion and smooth scrolling from Lenis, kept light on purpose.",
        ],
      },
      { type: "h", text: "The stack" },
      {
        type: "p",
        text: "Next.js with the App Router, TypeScript, Tailwind CSS, Convex for the backend and database, Clerk for sign-in, Cloudinary for photos and Zod for validation. The showroom even runs without the sign-in and database services configured; accounts and the cart simply stay hidden, which makes it easy to preview and develop.",
      },
      {
        type: "p",
        text: "The lesson I keep coming back to: build around how the business already sells. For Riche ou Rien that is WhatsApp, and the website's job is to start that conversation faster.",
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

/** Rough reading time at 220 words a minute. */
export function readingMinutes(a: Article) {
  const words = a.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
