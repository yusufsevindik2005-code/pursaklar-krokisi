import type { SystemContent } from "@/lib/system-content";

/**
 * Systems that appeared across the page collapse into one clean statement, right before the call to
 * action. `active` drives the collapse (a plain CSS transition, `data-on`) instead of a scroll-linked
 * animation - there is no real page scroll left for a scroll-linked timeline to read.
 */
export function Converge({ s, active }: { s: SystemContent; active: boolean }) {
  const labels = [
    ...Object.values(s.hero.nodes).map((n) => n.label),
    ...Object.values(s.infra.nodes).map((n) => n.label.toUpperCase()),
  ];

  return (
    <section
      aria-labelledby="converge-title"
      className="relative overflow-clip py-[clamp(1.5rem,6vh,4rem)] text-center"
      data-on={active ? "" : undefined}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {labels.map((label, k) => {
          const a = (k / labels.length) * Math.PI * 2 + 0.4;
          const ring = k % 2 === 0 ? 1 : 0.62;
          const x = Math.round(Math.cos(a) * 42 * ring);
          const y = Math.round(Math.sin(a) * 150 * ring);
          return (
            <span
              key={`${label}-${k}`}
              className="conv-dot mono"
              style={{
                ["--x" as string]: `${x}vw`,
                ["--y" as string]: `${y}px`,
                ["--i" as string]: k,
              }}
            >
              {label}
            </span>
          );
        })}
      </div>

      <h2
        id="converge-title"
        className="conv-text relative text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-7xl lg:text-8xl"
      >
        <span className="block">{s.converge.line1}</span>
        <span className="text-gradient block">{s.converge.line2}</span>
      </h2>
    </section>
  );
}
