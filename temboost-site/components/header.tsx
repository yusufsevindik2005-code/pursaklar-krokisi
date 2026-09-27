import { LangSwitch } from "./lang-switch";
import { Logomark } from "./icons";
import { MobileMenu } from "./mobile-menu";
import type { Content } from "@/lib/content";
import { PATHS, SITE, type Lang } from "@/lib/site";

export function Header({ lang, c }: { lang: Lang; c: Content }) {
  const h = c.header;
  const links = [
    { href: "#about", label: h.about },
    { href: "#solutions", label: h.solutions },
    { href: "#process", label: h.process },
    { href: "#work", label: h.work },
  ];
  const cta = { href: "#contact", label: h.talk };

  return (
    <header className="sticky top-0 z-50">
      <div className="glass header-glass border-x-0 border-t-0">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-8">
          <a
            href={`${PATHS[lang]}#top`}
            aria-label={`${SITE.name} ${h.home}`}
            className="flex shrink-0 items-center gap-2.5 text-[17px] font-semibold tracking-tight"
          >
            <Logomark />
            <span>{SITE.name}</span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="rounded-full px-3.5 py-2 text-sm font-medium text-soft transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <LangSwitch current={lang} label={h.langLabel} />
            <a href={cta.href} className="btn btn-primary hidden h-10 px-5 text-sm sm:inline-flex">
              {h.talk}
            </a>
            <MobileMenu
              links={links}
              cta={cta}
              labels={{ open: h.menuOpen, close: h.menuClose, nav: h.menuLabel }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
