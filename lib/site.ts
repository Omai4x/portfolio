function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const netlify = process.env.URL;
  const url = explicit || (vercel && `https://${vercel}`) || netlify || "http://localhost:3000";
  return url.replace(/\/$/, "");
}

export const site = {
  name: "Emmanuel Okechukwu",
  shortName: "Emmanuel",
  role: "Full-Stack Developer & Designer",
  description:
    "Emmanuel Okechukwu is a full-stack developer and designer in Cotonou, Benin, and the founder of NeoWeb Services, building websites, mobile apps and the platforms behind them.",
  alternateNames: ["Emmanuel Nnamdi Okechukwu", "Emmanuel.Dev", "Omai4x"],
  // One line that sets this Emmanuel Okechukwu apart from others with the same name.
  // Use it word for word on every profile (GitHub, LinkedIn, X, ...).
  disambiguation:
    "Emmanuel Okechukwu (Omai4x) is a full-stack developer and designer in Cotonou, Benin, and the founder of NeoWeb Services. Not to be confused with the physician, public-health researcher, ceramic artist or video editor who share the name.",
  // The public address. NEXT_PUBLIC_SITE_URL wins (set it once you have a custom domain);
  // otherwise Vercel's or Netlify's production URL is used automatically.
  url: siteUrl(),
  location: "Remote",
  city: "Cotonou",
  country: "BJ",
  email: "emmanuelokechukwu291@gmail.com",
  github: "https://github.com/Omai4x",
  linkedin: "https://www.linkedin.com/in/emmanuel-okechukwu-05878a289",
  whatsapp: "https://wa.me/2290155558855",
  whatsappLabel: "+229 0155 558855",
  resume: "/resume/emmanuel-okechukwu-resume.pdf",
  portrait: "/portrait/emmanuel.jpg",
  available: true,
  // Every public profile of Emmanuel's. Search engines use this list (schema.org sameAs)
  // to tie them to this site, so add each new profile here.
  profiles: [
    "https://github.com/Omai4x",
    "https://www.linkedin.com/in/emmanuel-okechukwu-05878a289",
    "https://techlixinc.com/team/emmanuel-nnamdi-okechukwu",
  ],
  // Cal.com (or similar) booking link; the "Book a call" buttons appear once it is set.
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || "",
} as const;

export const nav = [
  { key: "work", path: "/work" },
  { key: "projects", path: "/projects" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "experience", path: "/experience" },
  { key: "articles", path: "/articles" },
  { key: "contact", path: "/contact" },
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

export const company = {
  name: "NeoWeb Services",
  role: "Founder",
  logo: "/logo/mylogo.png",
  description: "Websites and mobile apps for businesses in Benin.",
} as const;

export const techlix = {
  name: "Techlix Inc",
  role: "Principal Senior Developer & Project Manager",
  url: "https://techlixinc.com",
  logo: "/logos/techlix.webp",
} as const;

export const studio = {
  name: "Glitch & Gloom Studios",
  role: "Lead Developer",
  tagline: "Games from the static.",
  description:
    "An independent game studio in Lagos making games with stories and style rooted in West African folklore and modern Nigerian life. I lead development across the studio's games and web.",
  url: "https://glitchandgloomstudios.org",
  lockup: "/logos/glitch-and-gloom-lockup.webp",
  emblem: "/logos/glitch-and-gloom.webp",
  game: {
    name: "Madam Koi Koi",
    type: "First-person horror",
    status: "Out now",
    blurb:
      "Based on the boarding-school legend of the teacher in red heels. Track her by sound, stay out of the dark, and never look at her.",
    playUrl: "https://play.glitchandgloomstudios.org/madam-koi-koi/",
    icon: "/logos/madam-koi-koi.webp",
  },
} as const;


