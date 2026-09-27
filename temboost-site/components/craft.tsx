import { IconFlow, IconMegaphone, IconSpark, IconUsers } from "./icons";
import { Words } from "./words";
import type { Content } from "@/lib/content";
import { SERVICES } from "@/lib/site";

const ICONS = {
  spark: IconSpark,
  users: IconUsers,
  megaphone: IconMegaphone,
  flow: IconFlow,
} as const;

/**
 * What I do and how it works, as two big typographic scenes instead of card grids: oversized service
 * lines, then three outlined step numerals. Each is its own full-screen scene, so the two live as
 * separate fullpage slides (see home.tsx) rather than one continuous section.
 */
export function CraftSolutions({ c }: { c: Content }) {
  const s = c.services;
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-title"
      className="section-rule py-[clamp(1.25rem,4.5vh,3rem)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{s.eyebrow}</p>
          <h2
            id="solutions-title"
            className="mt-3 text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl"
          >
            <Words text={s.title} />
          </h2>
        </div>

        <ul className="mt-[clamp(1rem,3.5vh,2rem)]">
          {SERVICES.map((svc, i) => {
            const Icon = ICONS[svc.icon];
            const t = s.items[svc.id];
            return (
              <li key={svc.id} className="reveal">
                <article
                  id={svc.id}
                  className="row grid gap-4 py-[clamp(0.75rem,2.8vh,1.35rem)] lg:grid-cols-[6rem_1.2fr_0.8fr] lg:items-center lg:gap-10"
                >
                  <span className="row-idx mono" aria-hidden="true">
                    <Icon width={20} height={20} />
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="row-title">{t.title}</h3>
                  <p className="row-body text-[17px] font-medium leading-relaxed text-soft">{t.text}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function CraftProcess({ c }: { c: Content }) {
  const h = c.how;
  return (
    <section id="process" aria-labelledby="process-title" className="py-[clamp(1.25rem,5vh,3.5rem)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{h.eyebrow}</p>
          <h2
            id="process-title"
            className="mt-3 text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl"
          >
            <Words text={h.title} />
          </h2>
        </div>

        <ol className="mt-[clamp(1.5rem,5vh,3rem)] grid gap-8 md:grid-cols-3 md:gap-8">
          {h.steps.map((st, i) => (
            <li key={st.title} className="step reveal-card" style={{ ["--i" as string]: i }}>
              <span className="step-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{st.title}</h3>
              <p className="mt-2.5 max-w-sm text-[16px] leading-relaxed text-mute">{st.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
