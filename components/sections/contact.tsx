import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/icons";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";

const links = [
  { label: "GitHub", value: "@Omai4x", href: site.github, Icon: GithubIcon },
  { label: "LinkedIn", value: "Emmanuel Okechukwu", href: site.linkedin, Icon: LinkedinIcon },
  { label: "WhatsApp", value: site.whatsappLabel, href: site.whatsapp, Icon: WhatsappIcon },
];

export function Contact() {
  return (
    <section id="contact" className="container-page py-20 md:py-32">
      <div className="border-t border-line pt-6">
        <p className="label">04 — Contact</p>
        <Reveal>
          <h2 className="mt-10 font-serif text-[clamp(3rem,10vw,8.5rem)] leading-[0.92] tracking-[-0.03em]">
            Have a project?
            <br />
            <a href={`mailto:${site.email}`} className="group inline-flex items-baseline gap-3 text-accent">
              <em>Let&apos;s talk.</em>
              <ArrowUpRight className="h-[0.5em] w-[0.5em] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-12">
          <p className="max-w-md text-muted md:col-span-5">
            Tell me what you&apos;re building and where it&apos;s stuck. I usually reply within a day.
          </p>
          <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 md:col-span-7">
            <li className="bg-bg p-5">
              <p className="label">Email</p>
              <CopyEmail email={site.email} />
            </li>
            {links.map(({ label, value, href, Icon }) => (
              <li key={label} className="bg-bg p-5">
                <p className="label">{label}</p>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline mt-2 inline-flex items-center gap-2 text-sm"
                >
                  <Icon size={14} /> {value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
