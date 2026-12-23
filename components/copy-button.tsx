"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonSecondary, icon } from "./ui";

type Status = "idle" | "copied" | "failed";

export function CopyButton({ text, label, className = "" }: { text: string; label: string; className?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const message = { idle: label, copied: "Copied", failed: "Select and copy the text" }[status];

  return (
    <button type="button" onClick={copy} className={`${buttonSecondary} ${className}`}>
      {status === "copied" ? <Check {...icon} /> : <Copy {...icon} />}
      <span aria-live="polite">{message}</span>
    </button>
  );
}
