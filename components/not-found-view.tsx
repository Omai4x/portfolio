"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { company, nav } from "@/lib/site";

const copy = {
  en: {
    tag: "Error 404 · Page not found",
    title: "This page took a different route.",
    muted: "Let's get you back on track.",
    body: "The link may be old, mistyped, or the page has moved. Everything I've built is still a click away.",
    home: "Back to home",
    work: "See my work",
    talk: "Let's talk about your project",
    explore: "Or explore",
    other: "Version française",
    nav: { work: "Work", projects: "Projects", about: "About", services: "Services", experience: "Experience", articles: "Articles", contact: "Contact" },
  },
  fr: {
    tag: "Erreur 404 · Page introuvable",
    title: "Cette page a pris un autre chemin.",
    muted: "Revenons sur la bonne route.",
    body: "Le lien est peut-être ancien, mal saisi, ou la page a été déplacée. Tout ce que j'ai construit reste à portée de clic.",
    home: "Retour à l'accueil",
    work: "Voir mes réalisations",
    talk: "Parlons de votre projet",
    explore: "Ou explorez",
    other: "English version",
    nav: { work: "Réalisations", projects: "Projets", about: "À propos", services: "Services", experience: "Parcours", articles: "Articles", contact: "Contact" },
  },
} as const;

/** The 404 page body. `standalone` adds the logo row when there is no site header. */
export function NotFoundView({ standalone = false }: { standalone?: boolean }) {
  const [lang, setLang] = useState<"en" | "fr">("en");
  useEffect(() => {
    if (/^\/fr(\/|$)/.test(window.location.pathname)) setLang("fr");
  }, []);
  const c = copy[lang];
  const other = lang === "en" ? "fr" : "en";

  return (
    <section className={`container-page flex min-h-[100svh] flex-col pb-12 ${standalone ? "pt-6" : "pt-28 sm:pt-32"}`}>
      {standalone && (
        <Link href={`/${lang}`} className="flex items-center gap-3 self-start">
          <Image src={company.logo} alt={`${company.name} logo`} width={36} height={36} className="rounded-full ring-1 ring-line-strong" />
          <span className="font-display text-[1.1rem] font-semibold tracking-tight">
            Emmanuel<span className="text-accent">.Dev</span>
          </span>
        </Link>
      )}

      <div className="my-auto grid items-end gap-10 py-12 lg:grid-cols-12">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(7rem,26vw,20rem)] leading-[0.78] font-bold tracking-[-0.07em] text-line-strong select-none lg:col-span-6"
        >
          404
        </p>
        <div className="lg:col-span-6">
          <p className="tag">{c.tag}</p>
          <h1 className="mt-5 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.02]">
            {c.title} <span className="text-muted">{c.muted}</span>
          </h1>
          <p className="lead mt-6 max-w-[46ch]">{c.body}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={`/${lang}`} className="pill pill-solid">
              <ArrowLeft size={16} /> {c.home}
            </Link>
            <Link href={`/${lang}/work`} className="pill pill-line">
              {c.work}
            </Link>
            <Link href={`/${lang}/contact`} className="pill pill-line">
              {c.talk} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      <nav aria-label={c.explore} className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
        <span className="tag">{c.explore}</span>
        {nav.map((n) => (
          <Link key={n.key} href={`/${lang}${n.path}`} className="text-fg-2 transition-colors hover:text-accent">
            {c.nav[n.key]}
          </Link>
        ))}
        <Link href={`/${other}`} hrefLang={other} className="text-muted transition-colors hover:text-fg sm:ml-auto">
          {c.other} →
        </Link>
      </nav>
    </section>
  );
}
