"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email, copiedLabel = "Copied", copyLabel = "Copy email address" }: { email: string; copiedLabel?: string; copyLabel?: string }) {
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
      className="mt-2 inline-flex max-w-full items-center gap-2 text-left text-sm break-all hover:text-accent"
      aria-label={copied ? copiedLabel : `${copyLabel} ${email}`}
    >
      {copied ? <Check size={14} className="shrink-0 text-emerald-500" /> : <Copy size={14} className="shrink-0" />}
      <span aria-live="polite">{copied ? copiedLabel : email}</span>
    </button>
  );
}
