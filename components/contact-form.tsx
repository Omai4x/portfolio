"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { site } from "@/lib/site";
import { fill, type Dictionary } from "@/lib/i18n";
import { WhatsappIcon } from "./icons";

// Optional: set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree URL) to send the form
// without leaving the page. Without it, the form opens a pre-written email.
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = { kind: "idle" | "sending" | "sent" | "opened" | "error"; note?: string };

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg placeholder:text-muted/70 transition-colors outline-none focus:border-accent";

export function ContactForm({ t }: { t: Dictionary }) {
  const f = t.pages.contact.form;
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function read(form: HTMLFormElement) {
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    return { name: v("name"), email: v("email"), phone: v("phone"), service: v("service"), message: v("message") };
  }

  function check(v: ReturnType<typeof read>) {
    if (!v.name || !v.email || !v.message) return f.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return f.invalidEmail;
    return null;
  }

  function compose(v: ReturnType<typeof read>) {
    const lines = [`${f.name}: ${v.name}`, `${f.email}: ${v.email}`];
    if (v.phone) lines.push(`${f.phone}: ${v.phone}`);
    if (v.service) lines.push(`${f.service} ${v.service}`);
    lines.push("", v.message);
    return lines.join("\n");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = read(form);
    const problem = check(v);
    if (problem) return setStatus({ kind: "error", note: problem });
    const subject = fill(f.subject, { name: v.name });

    if (!endpoint) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose(v))}`;
      return setStatus({ kind: "opened", note: f.opened });
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...v, _subject: subject }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "sent", note: f.success });
    } catch {
      setStatus({ kind: "error", note: f.error });
    }
  }

  function onWhatsapp(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    const v = read(form);
    const problem = !v.name || !v.message ? f.required : null;
    if (problem) return setStatus({ kind: "error", note: problem });
    const phone = site.whatsapp.replace(/^.*wa\.me\//, "");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(compose(v))}`, "_blank", "noopener");
  }

  const label = "mb-2 block font-mono text-[0.7rem] tracking-[0.12em] text-muted uppercase";

  return (
    <form onSubmit={onSubmit} noValidate className="panel p-6 sm:p-10">
      <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)]">{f.title}</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            {f.name}
          </label>
          <input id="cf-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            {f.email}
          </label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>
            {f.phone} <span className="normal-case opacity-70">({f.optional})</span>
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="cf-service" className={label}>
            {f.service}
          </label>
          <div className="relative">
          <select id="cf-service" name="service" className={`${field} appearance-none pr-10`} defaultValue={t.capabilities[0].title}>
            {t.capabilities.map((c) => (
              <option key={c.title} value={c.title}>
                {c.need}
              </option>
            ))}
            <option value={f.other}>{f.other}</option>
          </select>
            <ChevronDown size={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted" />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={label}>
            {f.message}
          </label>
          <textarea id="cf-message" name="message" required rows={6} placeholder={f.messagePlaceholder} className={`${field} resize-y`} />
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status.kind === "sending"} className="pill pill-accent disabled:opacity-60">
          {status.kind === "sending" ? f.sending : f.send} <ArrowUpRight size={16} />
        </button>
        <button type="button" onClick={onWhatsapp} className="pill pill-line">
          <WhatsappIcon size={15} /> {f.sendWhatsapp}
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={`mt-5 flex min-h-6 items-center gap-2 text-sm ${status.kind === "error" ? "text-warn" : "text-ok"}`}
      >
        {(status.kind === "sent" || status.kind === "opened") && <Check size={15} />}
        {status.note}
      </p>
    </form>
  );
}
