export const site = {
  name: "Emmanuel Okechukwu",
  shortName: "Emmanuel",
  role: "Software Engineer & Designer",
  description:
    "Emmanuel Okechukwu is a software engineer and designer building websites, mobile apps and the platforms behind them — from hospital systems to marketplaces.",
  // Set NEXT_PUBLIC_SITE_URL in Vercel/Netlify once the domain is known.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Remote",
  email: "emmanuelokechukwu291@gmail.com",
  github: "https://github.com/Omai4x",
  linkedin: "https://www.linkedin.com/in/emmanuel-okechukwu-05878a289",
  whatsapp: "https://wa.me/2290155558855",
  whatsappLabel: "+229 0155 558855",
  resume: "/resume/emmanuel-okechukwu-resume.pdf",
  portrait: "/portrait/emmanuel.jpg",
  available: true,
} as const;

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
] as const;

export const capabilities = [
  {
    title: "Product engineering",
    body: "Full-stack web apps with Next.js, TypeScript and Convex — auth, roles, payments and admin dashboards included.",
  },
  {
    title: "Mobile",
    body: "Native Android in Kotlin and Jetpack Compose, and cross-platform apps with React Native and Expo.",
  },
  {
    title: "Websites",
    body: "Fast, bilingual, search-friendly marketing sites and storefronts for businesses across West Africa.",
  },
  {
    title: "Design",
    body: "Interface design, design systems and brand work in Figma, Photoshop and Illustrator.",
  },
] as const;

export const stack = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js"] },
  { group: "Backend", items: ["Convex", "Node.js", "Express", "Clerk", "Paystack", "Socket.IO"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Prisma", "Supabase", "Firebase"] },
  { group: "Mobile", items: ["Kotlin", "Jetpack Compose", "React Native", "Expo", "Swift"] },
  { group: "Design", items: ["Figma", "Photoshop", "Illustrator", "Canva", "Logo & brand design"] },
  { group: "Security & networking", items: ["Firewalls & VPNs", "TCP/IP, DNS, DHCP", "Wireshark", "Nmap", "Incident response basics"] },
  { group: "Tools", items: ["Git", "Docker", "Linux", "Vercel", "Turborepo", "Vitest"] },
] as const;
