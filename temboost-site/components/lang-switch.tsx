import { PATHS, type Lang } from "@/lib/site";

const OPTIONS: { lang: Lang; label: string; full: string }[] = [
  { lang: "en", label: "EN", full: "English" },
  { lang: "tr", label: "TR", full: "Türkçe" },
];

export function LangSwitch({ current, label }: { current: Lang; label: string }) {
  return (
    <nav
      aria-label={label}
      className="flex items-center rounded-full border border-line bg-white/[0.04] p-0.5 text-[12.5px] font-semibold"
    >
      {OPTIONS.map((o) => {
        const active = o.lang === current;
        return (
          <a
            key={o.lang}
            href={PATHS[o.lang]}
            lang={o.lang}
            hrefLang={o.lang}
            aria-label={o.full}
            aria-current={active ? "page" : undefined}
            className={
              "rounded-full px-2.5 py-1.5 transition-colors " +
              (active ? "bg-white/12 text-white" : "text-mute hover:text-white")
            }
          >
            {o.label}
          </a>
        );
      })}
    </nav>
  );
}
