import { WorkflowBuilder } from "./workflow-builder";
import { Words } from "./words";
import type { SystemContent } from "@/lib/system-content";

export function UseCase({ s }: { s: SystemContent["builder"] }) {
  return (
    <section
      id="example"
      aria-labelledby="example-title"
      className="section-rule py-[clamp(1rem,3.5vh,2rem)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{s.eyebrow}</p>
          <h2
            id="example-title"
            className="mt-2 text-[clamp(1.5rem,3.5vh,2.75rem)] font-semibold tracking-[-0.03em]"
          >
            <Words text={s.title} />
          </h2>
          <p className="mt-2 text-base leading-relaxed text-mute sm:text-lg">{s.intro}</p>
        </div>

        <div className="reveal mt-[clamp(0.75rem,3vh,1.75rem)]">
          <WorkflowBuilder s={s} />
        </div>
      </div>
    </section>
  );
}
