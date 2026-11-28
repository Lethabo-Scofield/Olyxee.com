"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";

export default function ShareButton({ className }: { className: string }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable; nothing else to do
    }
  }

  return (
    <button type="button" onClick={onCopy} className={className}>
      <Link2 size={15} aria-hidden />
      <span aria-live="polite">{copied ? "Link copied" : "Copy verification link"}</span>
    </button>
  );
}
