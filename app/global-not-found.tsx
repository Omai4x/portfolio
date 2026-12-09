import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { NotFoundView } from "@/components/not-found-view";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  title: "Page not found · Emmanuel Okechukwu",
  description: "This page doesn't exist. Visit Emmanuel Okechukwu's portfolio at emmanuelokechukwu.online.",
  robots: { index: false, follow: true },
};

// This page skips the normal layout, so apply the visitor's saved theme here (dark by default).
const themeScript = `try{var t=localStorage.getItem("theme");var d=document.documentElement;if(t==="light"){d.classList.remove("dark");d.classList.add("light")}}catch(e){}`;

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`dark ${geist.variable} ${mono.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main>
          <NotFoundView standalone />
        </main>
      </body>
    </html>
  );
}
