"use client";

import { useEffect, useId, useRef, useState } from "react";
import { IconClose, IconMenu } from "./icons";

type Props = {
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
  labels: { open: string; close: string; nav: string };
};

export function MobileMenu({ links, cta, labels }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.04] text-soft transition-colors hover:text-white"
      >
        {open ? <IconClose /> : <IconMenu />}
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full border-b border-line bg-[#07090f] px-5 pb-6 pt-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
        >
          <nav aria-label={labels.nav}>
            <ul className="divide-y divide-line">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 text-[17px] font-medium text-soft transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={cta.href}
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-4 h-12 w-full text-[15px]"
          >
            {cta.label}
          </a>
        </div>
      )}
    </div>
  );
}
