import { capabilities, stack } from "@/lib/site";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="container-page py-20 md:py-28">
      <SectionHeading index="02" title="About">
        <Reveal>
          <p className="max-w-3xl font-serif text-3xl leading-[1.15] tracking-tight md:text-4xl">
            I work across the whole product — the interface, the API, the database and the release — so the thing
            that ships is the thing that was designed.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 grid max-w-3xl gap-5 text-muted md:grid-cols-2">
            <p>
              Most of my work is for businesses in West Africa: hospitals, retailers, logistics companies and
              startups. That means bilingual interfaces, payments over Paystack and Flutterwave, WhatsApp as a
              sales channel, and apps that keep working on a bad connection — or with none at all.
            </p>
            <p>
              I care about the last 1% of polish as much as the first 99% of function, and I write things down:
              most of my projects ship with handover docs, role guides and tests so the next person can keep going.
            </p>
          </div>
        </Reveal>
      </SectionHeading>

      <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05} className="bg-bg p-6">
            <h3 className="font-medium">{c.title}</h3>
            <p className="mt-2 text-sm text-muted">{c.body}</p>
          </Reveal>
        ))}
      </div>

      <dl className="mt-16 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((s) => (
          <div key={s.group} className="border-t border-line pt-4">
            <dt className="label">{s.group}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
