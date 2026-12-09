import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { studio } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

/** Glitch & Gloom feature: always the studio's dark look, whatever the theme. */
export function Studio({ t }: { t: Dictionary }) {
  const g = studio.game;
  return (
    <section className="section pt-0">
      <div className="container-page">
        <Reveal>
          <div className="grid items-center gap-12 rounded-[24px] border border-[#26262a] bg-[#0f0f11] p-7 text-[#ededea] sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <p className="font-mono text-[0.72rem] tracking-[0.14em] text-[#f87171] uppercase">
                {t.hero.metaLead} · {studio.name}
              </p>
              <Image src={studio.lockup} alt={studio.name} width={558} height={441} sizes="300px" className="mt-6 h-auto w-[min(280px,60vw)]" />
              <p className="mt-4 text-[1.05rem] text-[#9a9a95] italic">{t.studio.tagline}</p>
              <p className="mt-5 max-w-[52ch] leading-relaxed text-[#c4c4bf]">{t.studio.description}</p>
              <a href={studio.url} target="_blank" rel="noreferrer" className="pill mt-8 bg-[#ededea] text-[#0f0f11] hover:bg-white">
                {t.cta.visitStudio} <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="rounded-[18px] border border-[#2a2a2f] bg-[#161618] p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <Image src={g.icon} alt="" width={64} height={64} className="rounded-[14px]" />
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-[#4ade80] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {t.studio.gameStatus}
                  </span>
                  <h3 className="text-2xl">{g.name}</h3>
                  <p className="text-sm text-[#9a9a95]">{t.studio.gameType}</p>
                </div>
              </div>
              <p className="mt-5 leading-relaxed text-[#c4c4bf]">{t.studio.gameBlurb}</p>
              <a href={g.playUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-medium text-[#3ccfbf] hover:underline">
                <Play size={15} /> {t.cta.play}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
