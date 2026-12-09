import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Intro } from "@/components/sections/intro";
import { Studio } from "@/components/sections/studio";
import { ContactCta } from "@/components/sections/contact";
import { Reveal } from "@/components/reveal";
import { company, site, techlix } from "@/lib/site";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLang, type LangParams } from "@/lib/page";
import { breadcrumbLd, ld } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "/about", `${t.pages.about.title} · ${t.meta.seoTitle}`, t.meta.description, "/portrait/emmanuel.jpg");
}

export default async function AboutPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const h = t.hero;
  const meta = [
    { k: h.metaRole, v: t.meta.role },
    { k: h.metaFounder, v: company.name },
    { k: h.metaLead, v: `${techlix.name} · Glitch & Gloom` },
    { k: h.metaBased, v: h.based },
  ];
  const [first, ...rest] = site.name.split(" ");

  const jsonLd = ld(
    { "@type": "ProfilePage", url: `${site.url}/${lang}/about`, mainEntity: { "@id": `${site.url}/#person` } },
    breadcrumbLd([
      { name: site.name, path: `/${lang}` },
      { name: t.pages.about.title, path: `/${lang}/about` },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <header className="border-b border-line pt-36 pb-16 sm:pt-44">
        <div className="container-page grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="tag">{t.pages.about.title}</p>
            <h1 className="mt-6 text-[clamp(3rem,8vw,7rem)] leading-[0.9]">
              {first}
              <br />
              <span className="text-muted">{rest.join(" ")}</span>
            </h1>
            <p className="lead mt-8 max-w-[48ch]">{t.meta.description}</p>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {meta.map((m) => (
                <div key={m.k}>
                  <dt className="tag text-[0.62rem]">{m.k}</dt>
                  <dd className="mt-1 text-sm leading-snug text-fg-2">{m.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href={href(lang, "/contact")} className="pill pill-solid">
                {t.cta.talk} <ArrowUpRight size={16} />
              </Link>
              <a href={site.resume} download className="pill pill-line">
                {t.cta.resume}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <figure className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[18px] border border-line bg-elev lg:ml-auto">
              <Image
                src={site.portrait}
                alt={`${t.ui.portraitOf} ${site.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 460px, 90vw"
                className="object-cover object-top"
              />
            </figure>
          </Reveal>
        </div>
      </header>
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="tag">{t.pages.about.storyTitle}</p>
          </Reveal>
          <div className="lg:col-span-9">
            <Reveal>
              <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.02]">{t.pages.about.claim}</h2>
            </Reveal>
            <div className="mt-12 grid gap-x-10 gap-y-6 text-[1.05rem] leading-relaxed text-fg-2 md:grid-cols-2">
              {t.pages.about.story.map((para, i) => (
                <Reveal key={i} delay={(i % 2) * 0.06}>
                  <p className={i === 0 ? "text-fg" : ""}>{para}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Intro lang={lang} t={t} />
      <Studio t={t} />
      <ContactCta lang={lang} t={t} />
    </>
  );
}
