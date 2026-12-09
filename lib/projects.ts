import type { Locale } from "./i18n";
import { projectsFr } from "./projects-fr";

export type Category = "Platform" | "Mobile" | "Website" | "Commerce";
export type Status = "Live" | "In development" | "Launching soon" | "Private";

export type Project = {
  slug: string;
  title: string;
  year: string;
  category: Category;
  status: Status;
  role: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  /** Screenshot in /public; projects without one get a typographic cover. */
  image?: string;
  /** Cover tint (any CSS color) used when there is no screenshot. */
  tint: string;
  /** Square logo in /public/logos. "fill" logos carry their own background. */
  logo?: string;
  logoFit?: "contain" | "fill";
  live?: string;
  source?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "hellena-hms",
    title: "Hellena HMS",
    year: "2026",
    category: "Platform",
    status: "Live",
    role: "Lead engineer",
    summary: "The hospital management system that runs Hellena Hospital, from admission to billing.",
    overview:
      "A typesafe, cloud-native hospital management system for Hellena Hospital. Staff work in one app across clinical records, nursing, laboratory, radiology, pharmacy, admissions, surgery, billing and reporting, and patients get their own portal.",
    highlights: [
      "Patient portal and staff app in one Next.js codebase, with Convex as the real-time backend",
      "Role-based access for every department, with a step-by-step guide and illustrated PDF manual per role",
      "A standalone disaster-recovery console deployed on its own subdomain",
      "pnpm + Turborepo monorepo with shared Zod schemas, tested with Vitest and convex-test",
    ],
    stack: ["Next.js", "TypeScript", "Convex", "Clerk", "Tailwind", "Turborepo"],
    tint: "#b4232c",
    logo: "/logos/hellena.webp",
    logoFit: "contain",
    live: "https://portal.hellenahospital.com",
    featured: true,
  },
  {
    slug: "hustla",
    title: "Hustla",
    year: "2026",
    category: "Platform",
    status: "In development",
    role: "Design & engineering",
    summary: "A hyper-local marketplace for Nigeria: buy from sellers near you, paid through escrow.",
    overview:
      "Buyers find sellers close to them, order, and pay into escrow; sellers run a storefront from their phone; operators oversee the platform from a web admin. Three apps share one Convex backend.",
    highlights: [
      "Expo mobile app for buyers and sellers, plus a Next.js admin panel for operators",
      "The client is never trusted: prices are computed on the server and every Paystack payment is confirmed server-side",
      "A shared design system across the mobile app and the web prototype",
    ],
    stack: ["Expo", "React Native", "Convex", "Clerk", "Next.js", "Paystack"],
    tint: "#1f8a5b",
    logo: "/logos/hustla.webp",
    logoFit: "fill",
    featured: true,
  },
  {
    slug: "neocalc",
    title: "NeoCalc",
    year: "2026",
    category: "Mobile",
    status: "Live",
    role: "Solo developer",
    summary: "A calculator that also does money: 162 currencies offline and a bill splitter accurate to the penny.",
    overview:
      "An Android calculator with a scientific keypad that respects operator precedence, currency conversion that keeps working offline, unit conversion, and a bill splitter. No account, no analytics, no ads and no trackers.",
    highlights: [
      "162 currencies plus Bitcoin, Ethereum and gold, cached so a cold start with no signal still answers",
      "Plain-language input such as “300 dollars in naira” or “20% off 45”, and price scanning with the camera",
      "Home-screen widget, Quick Settings tile and background rate alerts",
      "Covered by 205 unit tests",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Android"],
    image: "/projects/neocalc.jpg",
    tint: "#e0561b",
    logo: "/logos/neocalc.webp",
    logoFit: "fill",
    live: "https://omai4x.github.io/neocalc/",
    source: "https://github.com/Omai4x/neocalc",
    featured: true,
  },
  {
    slug: "riche-ou-rien",
    title: "Riche ou Rien",
    year: "2026",
    category: "Commerce",
    status: "Live",
    role: "Design & engineering",
    summary: "A bilingual digital showroom that turns social-media visitors into WhatsApp orders.",
    overview:
      "A mobile-first showroom in French and English for a Cotonou fashion brand. Visitors browse collections and order over WhatsApp, and staff run orders, customers and the catalogue from a private back office.",
    highlights: [
      "Staff area with admin and staff roles, checked on the server and again by Convex for every query",
      "Catalogue, collections, orders, customers and analytics in one dashboard",
      "Photos served through Cloudinary, motion with Framer Motion and Lenis",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Convex", "Clerk", "Cloudinary"],
    tint: "#14532d",
    logo: "/logos/riche-ou-rien.webp",
    logoFit: "fill",
    live: "https://riche-ou-rien.vercel.app",
    featured: true,
  },
  {
    slug: "hellena-hospital",
    title: "Hellena Hospital",
    year: "2026",
    category: "Website",
    status: "Live",
    role: "Design & engineering",
    summary: "The public website for Hellena Hospital: services, departments and appointment enquiries.",
    overview:
      "A fast, trustworthy website that helps patients find services, departments and contact details, and book appointments.",
    highlights: [
      "Clear paths to emergency contact and appointment booking",
      "Responsive, search-friendly pages for every service",
    ],
    stack: ["Next.js", "React", "Tailwind"],
    image: "/projects/hellena-hospital.jpg",
    tint: "#9f1d22",
    logo: "/logos/hellena.webp",
    logoFit: "contain",
    live: "https://hellenahospital.com",
    featured: true,
  },
  {
    slug: "averion-hair",
    title: "Averion Hair",
    year: "2026",
    category: "Commerce",
    status: "Launching soon",
    role: "Lead developer",
    summary: "A luxury raw-hair storefront rebuilt off WordPress, with anti-counterfeit QR authentication.",
    overview:
      "A full rebuild of the Averion Hair e-commerce platform, moving it from WordPress and WooCommerce to a modern stack with room to grow.",
    highlights: [
      "QR-code product authentication and registration to fight counterfeits",
      "Tiered VIP loyalty programme (Bronze, Silver, Gold)",
      "Admin panel with admin and staff roles, and checkout over several payment providers",
    ],
    stack: ["Next.js", "Convex", "Clerk", "Paystack", "Flutterwave"],
    image: "/projects/averion-hair.jpg",
    tint: "#a07a2c",
    logo: "/logos/averion-hair.webp",
    logoFit: "contain",
    live: "https://averionhair.com",
    featured: true,
  },
  {
    slug: "techlix",
    title: "Techlix",
    year: "2026",
    category: "Website",
    status: "Live",
    role: "Lead developer",
    summary: "The company site for Techlix Inc and its ventures, with a dashboard that edits every page.",
    overview:
      "A Next.js site whose content is fully editable from an admin dashboard. Saving updates the live site immediately, and scheduled posts go live on their own.",
    highlights: [
      "Admin dashboard built with shadcn/ui, protected by Clerk with role checks in Convex",
      "Falls back to built-in content until the backend is connected",
    ],
    stack: ["Next.js", "Convex", "Clerk", "shadcn/ui", "Tailwind"],
    tint: "#2563eb",
    logo: "/logos/techlix.webp",
    logoFit: "contain",
    live: "https://techlixinc.com",
  },
  {
    slug: "mechandme",
    title: "MechandMe",
    year: "2026",
    category: "Mobile",
    status: "In development",
    role: "Lead developer · Techlix Inc",
    summary: "Roadside assistance in one app, connecting drivers with nearby mechanics and tow trucks.",
    overview:
      "A marketplace for three groups: drivers who need repairs or recovery, mechanics and workshops, and tow-truck operators. Drivers compare nearby providers, chat, request a job and follow it live.",
    highlights: [
      "Provider onboarding with KYC verification, an online switch and active-job flow",
      "Separate dashboards for availability, incoming requests, jobs and reviews",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Convex", "Clerk"],
    tint: "#ca8a04",
    logo: "/logos/mechandme.webp",
    logoFit: "contain",
  },
  {
    slug: "vault",
    title: "Vault",
    year: "2026",
    category: "Mobile",
    status: "In development",
    role: "Solo developer",
    summary: "A private, offline-first personal finance app, native on both Android and iPhone.",
    overview:
      "Vault shows exactly where your money is and where it goes, across cash, bank and mobile money, in XOF and NGN. It has no cloud, no accounts and no analytics, and it works fully offline.",
    highlights: [
      "Native Kotlin on Android and Swift on iOS, both verified against a shared set of money-rule fixtures",
      "Works fully offline: the only network feature is opt-in live exchange rates, and backups are encrypted files the user exports",
      "English and French from day one",
    ],
    stack: ["Kotlin", "Swift", "Android", "iOS"],
    tint: "#334155",
    logo: "/logos/vault.webp",
    logoFit: "fill",
  },
  {
    slug: "campusping",
    title: "CampusPing",
    year: "2026",
    category: "Mobile",
    status: "Private",
    role: "Built at NeoWeb Services",
    summary: "A reminder and study assistant for Nigerian university students that runs fully on the device.",
    overview:
      "Reminders for assignments, tests, exams and fees, a weekly timetable, a course-PDF library, a GPA calculator and an attendance tracker, with no account and no network calls.",
    highlights: [
      "Alarm-style due-time alerts that ring over the lock screen, with snooze",
      "PDF reader with bookmarks, notes and export",
      "Home-screen widgets for deadlines and today's classes",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Android"],
    tint: "#7c3aed",
    logo: "/logos/campusping.webp",
    logoFit: "contain",
  },
  {
    slug: "djos",
    title: "Djos Apple & Services",
    year: "2026",
    category: "Commerce",
    status: "In development",
    role: "Design & engineering",
    summary: "Website, admin CMS and an IMEI register for a phone shop in Cotonou.",
    overview:
      "A storefront for a phone shop in Akpakpa, Cotonou, with an admin CMS and Djos Trace, a register for checking phones by IMEI.",
    highlights: ["Product catalogue and services managed from the CMS", "Djos Trace IMEI register"],
    stack: ["Next.js", "TypeScript", "Tailwind"],
    tint: "#52525b",
    logo: "/logos/djos.webp",
    logoFit: "fill",
  },
  {
    slug: "averion",
    title: "Averion",
    year: "2026",
    category: "Website",
    status: "Live",
    role: "Design & engineering",
    summary: "Brand and services website for Averion, a business-systems consultancy.",
    overview:
      "A brand site for Averion, which builds and optimises business systems for technology, logistics, e-commerce and healthcare organisations.",
    highlights: ["Brand identity carried into a fast, single-page React build"],
    stack: ["React", "Vite", "TypeScript"],
    image: "/projects/averion.jpg",
    tint: "#1d4ed8",
    logo: "/logos/averion.webp",
    logoFit: "contain",
    live: "https://getaverion.com",
  },
  {
    slug: "gralex-logistique",
    title: "GraLex Logistique",
    year: "2026",
    category: "Website",
    status: "Live",
    role: "Design & engineering",
    summary: "An eight-page website for a logistics company working the West African corridor.",
    overview:
      "A marketing site for a delivery company operating across Benin, Nigeria and West Africa, built with plain HTML, CSS and JavaScript.",
    highlights: [
      "Simulated real-time shipment tracking and a validated quote form",
      "Filterable gallery, blog with search, and a services FAQ",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/gralex.jpg",
    tint: "#f97316",
    live: "https://omai4x.github.io/gralex-logistique/",
    source: "https://github.com/Omai4x/gralex-logistique",
  },
  {
    slug: "sarl-nas",
    title: "SARL NAS",
    year: "2026",
    category: "Website",
    status: "Live",
    role: "Design & engineering",
    summary: "A French-language demo site for a parcel-delivery company shipping between Europe and Benin.",
    overview: "A quick client demo built in an afternoon: services, parcel tracking and quote requests.",
    highlights: ["Parcel tracking search and quote call-to-action", "Built without frameworks or a build step"],
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/sarl-nas.jpg",
    tint: "#c62828",
    logo: "/logos/sarl-nas.webp",
    logoFit: "contain",
    live: "https://omai4x.github.io/sarl-nas/",
    source: "https://github.com/Omai4x/sarl-nas",
  },
  {
    slug: "swiftdrop",
    title: "SwiftDrop",
    year: "2026",
    category: "Platform",
    status: "Private",
    role: "Full-stack developer",
    summary: "A real-time parcel delivery platform with live tracking and instant dispatch.",
    overview: "A logistics platform for dispatching couriers and tracking parcels in real time.",
    highlights: ["Live tracking over Socket.IO", "Dispatch and delivery workflow backed by PostgreSQL"],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Socket.IO"],
    tint: "#ea580c",
    logo: "/logos/swiftdrop.webp",
    logoFit: "fill",
  },
  {
    slug: "university-result-management-system",
    title: "University Result Management",
    year: "2025",
    category: "Platform",
    status: "Private",
    role: "Full-stack developer",
    summary: "A role-based system for managing academic records, from grading to transcripts.",
    overview:
      "A result management system for universities with separate spaces for administrators, faculty and students, covering result computation, grading and academic records.",
    highlights: [
      "Role-based access for admins, faculty and students",
      "Secure authentication and real-time updates",
      "Automated result computation and transcript generation",
    ],
    stack: ["React", "Node.js", "PostgreSQL"],
    tint: "#3b5bdb",
  },
];

export const categories: Category[] = ["Platform", "Mobile", "Commerce", "Website"];

/** Projects with their copy in the requested language. */
export function getProjects(locale: Locale): Project[] {
  if (locale === "en") return projects;
  return projects.map((p) => ({ ...p, ...(projectsFr[p.slug] ?? {}) }));
}
export const getFeatured = (locale: Locale) => getProjects(locale).filter((p) => p.featured);
export const getProject = (locale: Locale, slug: string) => getProjects(locale).find((p) => p.slug === slug);
