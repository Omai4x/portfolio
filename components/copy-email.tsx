"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-2 inline-flex max-w-full items-center gap-2 text-left text-sm break-all"
      aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
    >
      {copied ? <Check size={14} className="shrink-0 text-emerald-500" /> : <Copy size={14} className="shrink-0" />}
      <span aria-live="polite">{copied ? "Copied" : email}</span>
    </button>
  );
}
