import { Logomark } from "./icons";
import type { Content } from "@/lib/content";
import { PROFILES, SITE } from "@/lib/site";

export function Footer({ c }: { c: Content }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-6 sm:flex-row sm:items-start sm:justify-between sm:px-8">
        <div>
          <div className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
            <Logomark size={26} uid="lm-footer" />
            {SITE.name}
          </div>
          <p className="mt-2 text-sm text-mute">{c.tagline}</p>
          <nav
            aria-label={c.footer.profilesLabel}
            className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm"
          >
            {PROFILES.map((p) => (
              <a
                key={p.id}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-soft transition-colors hover:text-white"
              >
                {p.name}
              </a>
            ))}
          </nav>
        </div>
        <div className="text-sm text-mute sm:text-right">
          {/* plain text on purpose: a mailto link does nothing on a device without a mail app, the contact button offers the options */}
          <span className="select-all text-soft">{SITE.email}</span>
          <p className="mt-2">
            &copy; 2026 {SITE.name}. {c.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
