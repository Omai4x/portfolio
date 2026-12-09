import { Hero } from "@/components/sections/hero";
import { Ticker } from "@/components/sections/ticker";
import { WorkPreview } from "@/components/sections/featured-work";
import { Intro } from "@/components/sections/intro";
import { ServicesPreview } from "@/components/sections/services";
import { Studio } from "@/components/sections/studio";
import { ContactCta } from "@/components/sections/contact";
import { resolveLang, type LangParams } from "@/lib/page";

export default async function Home({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  return (
    <>
      <Hero lang={lang} t={t} />
      <Ticker words={t.ticker} />
      <WorkPreview lang={lang} t={t} />
      <Studio t={t} />
      <Intro lang={lang} t={t} compact />
      <ServicesPreview lang={lang} t={t} />
      <ContactCta lang={lang} t={t} />
    </>
  );
}
