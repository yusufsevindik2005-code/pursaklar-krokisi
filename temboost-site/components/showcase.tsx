"use client";

import { useReducedMotion } from "./graph/hooks";
import { IconArrow } from "./icons";
import type { Content } from "@/lib/content";

const pad = (n: number) => String(n).padStart(2, "0");

// Where each node sits before it arrives: scattered and tilted, like an unplaced puzzle piece.
// One fixed set, reused by position (every build has 4 nodes) — the assembly always plays the same
// small choreography, which reads as a signature motion rather than randomness.
const SCATTER = [
  { x: "-3.6rem", y: "-2.6rem", r: "-9deg" },
  { x: "3.1rem", y: "-3.3rem", r: "7deg" },
  { x: "-2.7rem", y: "3rem", r: "8deg" },
  { x: "3.5rem", y: "2.5rem", r: "-6deg" },
];
const scatterStyle = (i: number) => ({
  ["--i" as string]: i,
  ["--px" as string]: SCATTER[i % SCATTER.length].x,
  ["--py" as string]: SCATTER[i % SCATTER.length].y,
  ["--pr" as string]: SCATTER[i % SCATTER.length].r,
});

/**
 * Selected Work as ONE full-screen showcase instead of four cards: a giant project number, a large
 * workflow that fills most of the width, and a few lines of text. One workflow line runs across the
 * whole scene, so each project's nodes simply take their place on the same line. The last step turns
 * the four builds into one chain that ends at Contact. `stage` is driven by the fullpage controller;
 * every visual change here is a CSS transition on transform and opacity. Reduced motion gets a calm
 * stacked version with everything shown at once.
 */
export function Showcase({
  w,
  stage,
  active,
  flat,
}: {
  w: Content["work"];
  stage: number;
  active: boolean;
  /** Everything shown at once, no staged reveal - the normal-scroll fallback (a phone, or reduced
   * motion), where there is no fullpage controller to step through the builds for the visitor. */
  flat: boolean;
}) {
  const items = w.items;
  const STEPS = items.length + 1; // the last step is the closing chain
  const reduced = useReducedMotion();

  const pinned = !reduced && !flat;
  const st = pinned ? stage : STEPS - 1;

  const stateOf = (k: number) => (k < st ? "before" : k > st ? "after" : "active");
  // hidden steps must not be reachable with the keyboard while the scene is pinned
  const tab = (k: number) => (pinned && k !== st ? -1 : undefined);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="show section-rule h-full"
      data-static={pinned ? undefined : ""}
      data-live={active && pinned ? "" : undefined}
      data-stage={st}
    >
      <div className="show-sticky h-full">
        <div className="show-frame">
          <header className="show-head">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{w.eyebrow}</p>
            <h2 id="work-title" className="show-title">
              {w.title}
            </h2>
          </header>

          <ol className="show-ticks" aria-hidden="true">
            {Array.from({ length: STEPS }, (_, k) => (
              <li key={k} data-on={k === st ? "" : undefined} />
            ))}
          </ol>

          <div className="show-rail" aria-hidden="true" />

          <div className="show-items">
            {items.map((it, k) => (
              <article key={it.title} className="show-item" data-state={stateOf(k)}>
                <span className="show-num mono" aria-hidden="true">
                  {pad(k + 1)}
                </span>

                <ol className="show-flow" aria-label={w.flowLabel}>
                  {it.nodes.map((n, i) => (
                    <li key={`${n.tag}-${n.name}`} className="show-node" data-type={n.type} style={scatterStyle(i)}>
                      <span className="scene-tag">{n.tag}</span>
                      <span className="scene-name">{n.name}</span>
                    </li>
                  ))}
                </ol>

                <div className="show-info">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent ring-1 ring-inset ring-accent/20">
                      {it.kind}
                    </span>
                    <span className="text-[12.5px] font-medium text-mute">{it.status}</span>
                  </p>
                  <h3 className="show-name">{it.title}</h3>
                  <p className="show-text">{it.text}</p>
                  {it.href ? (
                    <a
                      href={it.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={tab(k)}
                      className="show-cta mt-5 inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-accent"
                    >
                      {it.linkLabel}
                      <IconArrow />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}

            {/* closing step: the builds become one chain, and the chain ends at Contact */}
            <article className="show-item show-end" data-state={stateOf(items.length)} aria-label={w.end.join(", ")}>
              <ol className="show-flow">
                {w.end.map((name, i) => {
                  const last = i === w.end.length - 1;
                  const cls = "show-node";
                  const inner = (
                    <>
                      <span className="scene-tag">{pad(i + 1)}</span>
                      <span className="scene-name">{name}</span>
                    </>
                  );
                  return (
                    <li key={name} className={cls} data-type={last ? "ai" : i === 0 ? "in" : "out"} style={scatterStyle(i)}>
                      {last ? (
                        <a href="#contact" className="show-node-link" tabIndex={tab(items.length)}>
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </li>
                  );
                })}
              </ol>
            </article>
          </div>

          <p className="show-note">{w.note}</p>
        </div>
      </div>
    </section>
  );
}
