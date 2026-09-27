import Image from "next/image";
import { Words } from "./words";
import type { Content } from "@/lib/content";
import { SITE } from "@/lib/site";

/** Who, in a few lines: one statement, one fact, one promise. A layered portrait carries the rest. */
export function About({ c }: { c: Content }) {
  const a = c.about;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-rule relative overflow-hidden py-[clamp(1.5rem,6vh,4.5rem)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="reveal text-sm font-semibold uppercase tracking-[0.14em] text-accent">{a.eyebrow}</p>
            <h2
              id="about-title"
              className="mt-3 text-[clamp(2.1rem,5vh,4.6rem)] font-semibold leading-[1.02] tracking-[-0.05em]"
            >
              <Words text={a.title} />
            </h2>
            <p className="reveal mt-6 max-w-md text-xl leading-relaxed text-soft">{a.intro}</p>
            <p className="reveal mt-4 max-w-md text-lg leading-relaxed text-mute">{a.note}</p>
          </div>

          <figure className="about-portrait about-parallax reveal lg:col-span-5">
            <span className="about-glow" aria-hidden="true" />
            <span className="about-frame" aria-hidden="true" />
            <Image
              src="/yusuf-portrait.jpg"
              alt={a.photoAlt}
              width={825}
              height={1024}
              sizes="(min-width: 1024px) 480px, 90vw"
              unoptimized
              className="about-photo"
            />
            <figcaption className="about-card">
              <span className="text-[19px] font-semibold tracking-tight">{SITE.name}</span>
              <span className="text-sm text-mute">{a.role}</span>
              <span className="mt-3 flex flex-wrap gap-1.5" aria-label={a.focusLabel}>
                {a.focus.map((f) => (
                  <span key={f} className="focus-chip">
                    {f}
                  </span>
                ))}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
