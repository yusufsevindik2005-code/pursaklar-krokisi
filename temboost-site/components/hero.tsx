import { IconArrow } from "./icons";
import { LivingSystem } from "./living-system";
import { Words } from "./words";
import type { Content } from "@/lib/content";
import type { SystemContent } from "@/lib/system-content";

/** Poster-scale headline on the left, the live system bleeding off the right edge. */
export function Hero({ c, s }: { c: Content; s: SystemContent }) {
  const h = c.hero;
  const startWords = h.titleStart.split(" ").length;
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="hero relative flex h-full min-h-full items-center overflow-hidden py-[clamp(1rem,5vh,3rem)]"
    >
      <div className="bg-ambient" data-depth="14" />
      <div className="bg-grid" data-depth="7" />

      <div className="mx-auto grid w-full max-w-7xl items-start gap-8 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-0">
        <div className="hero-copy relative z-10 lg:pt-6" data-depth="-3">
          <h1
            id="hero-title"
            className="text-[2.9rem] font-semibold leading-[0.97] tracking-[-0.05em] sm:text-7xl lg:min-h-[3.88em] lg:text-[4.7rem] xl:text-[5.3rem]"
          >
            <Words text={h.titleStart} mode="load" />{" "}
            <Words text={h.titleAccent} mode="load" start={startWords} gradient />
          </h1>

          <div className="mt-4 max-w-xl sm:mt-6">
            <p
              className="rise text-lg leading-relaxed text-mute sm:text-xl"
              style={{ ["--d" as string]: "0s" }}
            >
              {h.sub}
            </p>

            {/* no .rise here on purpose: on iOS Safari the fade of this wrapper never rendered (frame-by-frame
                video: fully invisible until the animation ended, then a single-frame pop). The buttons are the
                main call to action, so they are simply there from the first frame. */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn btn-primary h-12 px-7 text-[15px]">
                {h.talk}
                <IconArrow />
              </a>
              <a href="#solutions" className="btn btn-ghost h-12 px-7 text-[15px]">
                {h.explore}
              </a>
            </div>
          </div>
        </div>

        <div className="hero-visual lg:-mr-[14vw] lg:ml-6" data-depth="4">
          <div className="rise" style={{ ["--d" as string]: "0.2s" }}>
            <LivingSystem s={s.hero} />
          </div>
        </div>
      </div>
    </section>
  );
}
