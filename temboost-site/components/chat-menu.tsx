"use client";

import { useEffect, useRef, useState } from "react";
import { IconArrow, IconCheck } from "./icons";
import { OutlookLogo } from "./mail-logos";

type Labels = {
  outlook: string;
  copy: string;
  copied: string;
  failed: string;
};

/**
 * Primary contact button. A single mailto link does nothing on a device without a mail app and the page
 * cannot detect that, so the button opens a short list instead: Outlook, or copy the address.
 * The list sits in the normal page flow (no floating layer), so the card's rounded clipping cannot cut it off.
 */
export function ChatMenu({
  label,
  labels,
  email,
  outlookHref,
}: {
  label: string;
  labels: Labels;
  email: string;
  outlookHref: string;
}) {
  const [open, setOpen] = useState(false);
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopy("idle"), 2600);
  }

  const item =
    "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white/[0.03] px-5 text-[14.5px] font-medium text-soft transition-colors hover:border-white/20 hover:bg-white/[0.07] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div ref={root} className="flex flex-col items-center gap-4">
      <button
        type="button"
        className="btn btn-primary h-12 px-8 text-[15px]"
        aria-expanded={open}
        aria-controls="chat-options"
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <IconArrow />
      </button>

      <div
        id="chat-options"
        hidden={!open}
        className="flex flex-wrap items-center justify-center gap-3"
      >
        <a href={outlookHref} target="_blank" rel="noopener noreferrer" className={item}>
          <OutlookLogo />
          {labels.outlook}
        </a>
        <button type="button" onClick={copyEmail} className={item}>
          {copy === "copied" ? <IconCheck /> : null}
          {copy === "copied" ? labels.copied : labels.copy}
        </button>
      </div>

      <span className="min-h-5 text-[13px] text-mute" role="status" aria-live="polite">
        {copy === "failed" ? labels.failed : ""}
      </span>
    </div>
  );
}
