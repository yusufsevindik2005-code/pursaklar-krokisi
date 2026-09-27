"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GraphCanvas, type EdgeState, type GEdge, type GNode, type NodeState, type PacketSpec } from "./graph/graph-canvas";
import { useReducedMotion } from "./graph/hooks";
import {
  IconBell,
  IconChat,
  IconClipboard,
  IconClock,
  IconDatabase,
  IconEdit,
  IconFlow,
  IconInbox,
  IconLink,
  IconMail,
  IconMegaphone,
  IconSpark,
  IconUsers,
} from "./icons";
import type { Content } from "@/lib/content";
import type { Layout } from "@/lib/graph";
import type { SystemContent } from "@/lib/system-content";

const WIDE: Layout = {
  w: 100,
  h: 72,
  pos: {
    form: [12, 36],
    core: [50, 36],
    crm: [86, 36],
    email: [12, 10],
    db: [12, 62],
    notify: [86, 10],
    mkt: [86, 62],
  },
};

const EDGES: GEdge[] = [
  { id: "form-core", from: "form", to: "core" },
  { id: "core-crm", from: "core", to: "crm" },
  { id: "email-notify", from: "email", to: "notify" },
  { id: "db-mkt", from: "db", to: "mkt" },
  { id: "form-email", from: "form", to: "email" },
  { id: "form-db", from: "form", to: "db" },
  { id: "notify-crm", from: "notify", to: "crm" },
  { id: "crm-mkt", from: "crm", to: "mkt" },
  { id: "core-email", from: "core", to: "email" },
  { id: "core-db", from: "core", to: "db" },
  { id: "core-notify", from: "core", to: "notify" },
  { id: "core-mkt", from: "core", to: "mkt" },
];

const CHAIN = ["form-core", "core-crm"];
const MESH = ["email-notify", "db-mkt", "form-email", "form-db", "notify-crm", "crm-mkt"];
const RADIAL = ["core-email", "core-db", "core-notify", "core-mkt"];
const EXTRA = ["email", "db", "notify", "mkt"];

/** Which connectors carry data at each graph stage (0..4). */
const FLOW: string[][] = [CHAIN, CHAIN, MESH, [...CHAIN, ...RADIAL], [...CHAIN, ...RADIAL]];

// scene 0 is the problem, scenes 1..5 are the five stages of the growing system
export const STORY_STAGES = 6;
const STAGES = STORY_STAGES;
const pad = (n: number) => String(n).padStart(2, "0");

const PAIN_ICONS = [IconEdit, IconClock, IconChat, IconLink, IconClipboard] as const;

// where each pain sits, and the spot (the "form" node) it collapses into; all values are % of the stage width
const PAINS = [
  { x: 2, y: 3 },
  { x: 55, y: 0 },
  { x: 10, y: 30 },
  { x: 56, y: 45 },
  { x: 3, y: 64 },
];
const HOME = { x: 8, y: 34 };
const ASPECT = 0.72;

/**
 * One full-screen scene that carries the whole argument: the repetitive work first, then the same
 * work collapsing into a single workflow that grows into one connected system. `stage` is driven by
 * the fullpage controller; every visual change here is a CSS transition on transform and opacity.
 */
export function Story({
  p,
  s,
  status,
  stage: stageProp,
  active,
  flat,
}: {
  p: Content["problem"];
  s: SystemContent["evolution"];
  status: string;
  stage: number;
  active: boolean;
  /** Everything shown at once, no staged reveal - the normal-scroll fallback (a phone, or reduced
   * motion), where there is no fullpage controller to step through the stages for the visitor. */
  flat: boolean;
}) {
  const reduced = useReducedMotion();
  const static_ = reduced || flat;
  const [pk, setPk] = useState<PacketSpec[]>([]);
  const count = useRef(0);

  const stage = static_ ? STAGES - 1 : stageProp;
  const g = Math.max(0, stage - 1); // graph stage, 0..4
  const progress = STAGES > 1 ? stage / (STAGES - 1) : 1;

  // data keeps moving along whichever connectors are live at this stage
  useEffect(() => {
    if (static_ || !active || stage === 0) {
      setPk([]);
      return;
    }
    const id = window.setInterval(() => {
      const list = FLOW[g];
      const k = count.current++;
      const spec: PacketSpec = {
        edge: list[k % list.length],
        key: `${g}-${k}`,
        ms: 1000,
        reverse: g >= 3 && k % 2 === 1,
      };
      setPk((prev) => [...prev.slice(-2), spec]);
    }, 720);
    return () => window.clearInterval(id);
  }, [static_, active, stage, g]);

  const nodes: GNode[] = useMemo(
    () => [
      { id: "form", label: s.nodes.form, icon: IconInbox },
      g >= 3
        ? { id: "core", label: s.nodes.ai, icon: IconSpark, core: true }
        : { id: "core", label: s.nodes.core, icon: IconFlow, core: true },
      { id: "crm", label: s.nodes.crm, icon: IconUsers },
      { id: "email", label: s.nodes.email, icon: IconMail },
      { id: "db", label: s.nodes.db, icon: IconDatabase },
      { id: "notify", label: s.nodes.notify, icon: IconBell },
      { id: "mkt", label: s.nodes.mkt, icon: IconMegaphone },
    ],
    [s, g],
  );

  const nodeState: Record<string, NodeState> = {};
  for (const id of ["form", "crm"]) nodeState[id] = "done";
  nodeState.core = g >= 3 ? "active" : "done";
  for (const id of EXTRA) nodeState[id] = g < 1 ? "hidden" : g === 1 ? "idle" : "done";

  const edgeState: Record<string, EdgeState> = {};
  for (const id of CHAIN) edgeState[id] = g <= 1 || g >= 3 ? "lit" : "done";
  for (const id of MESH) edgeState[id] = g < 2 ? "hidden" : g === 2 ? "lit" : g === 3 ? "dim" : "done";
  for (const id of RADIAL) edgeState[id] = g < 3 ? "hidden" : "lit";

  const blocks = [
    { title: p.title, text: p.intro, extra: p.bridge },
    ...s.stages.map((st) => ({ title: st.title, text: st.text, extra: "" })),
  ];

  return (
    <section
      id="system"
      aria-labelledby="system-title"
      className="story relative h-full"
      data-stage={stage}
      data-static={static_ ? "" : undefined}
    >
      <div className="story-sticky h-full">
        <div className="flex h-full min-h-fit items-center py-6">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
            <div>
              <h2 id="system-title" className="sr-only">
                {s.title}
              </h2>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                {stage === 0 ? p.eyebrow : s.eyebrow}
              </p>

              <div className="story-stack mt-4">
                {blocks.map((b, k) => (
                  <div
                    key={b.title}
                    className="story-block"
                    data-on={k === stage ? "" : undefined}
                    aria-hidden={k !== stage && !static_ ? true : undefined}
                  >
                    <p className={`story-title${k === STAGES - 1 ? " text-gradient" : ""}`} data-long={k === 0 ? "" : undefined}>
                      {b.title}
                    </p>
                    <p className="story-text">{b.text}</p>
                    {b.extra ? <p className="story-extra">{b.extra}</p> : null}
                  </div>
                ))}
              </div>

              {/* a live "which stage am I on" readout - meaningless once every stage is shown at once
                  (static/flat mode), so it's hidden there instead of permanently claiming 06 / 06 */}
              <div className="story-progress">
                <div className="evo-bar mt-8" aria-hidden="true">
                  <i style={{ transform: `scaleX(${progress.toFixed(3)})` }} />
                </div>
                <div className="mono mt-3 flex min-h-5 items-center justify-between gap-3 text-[10.5px] tracking-[0.12em] text-mute">
                  <span>
                    {s.stageLabel} {pad(stage + 1)} / {pad(STAGES)}
                  </span>
                  <span
                    className={`inline-flex items-center gap-2 text-right transition-opacity duration-700 ${
                      stage === STAGES - 1 ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <span className="tick" aria-hidden="true" />
                    <span className="hidden sm:inline">{s.frame}</span>
                    <span className="sm:hidden">{status}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="story-stage relative">
              <div className="story-graph glass-flat rounded-3xl p-2 sm:p-4" role="img" aria-label={s.aria}>
                <GraphCanvas
                  nodes={nodes}
                  edges={EDGES}
                  wide={WIDE}
                  nodeState={nodeState}
                  edgeState={edgeState}
                  packets={pk}
                  parallax
                >
                  <div className="evo-frame" />
                </GraphCanvas>
              </div>

              <ul className="pains">
                {p.items.map((item, i) => {
                  const Icon = PAIN_ICONS[i];
                  const at = PAINS[i];
                  return (
                    <li
                      key={item.title}
                      className="pain"
                      style={{
                        ["--x" as string]: `${at.x}%`,
                        ["--y" as string]: `${at.y}%`,
                        ["--dx" as string]: `${(HOME.x - at.x).toFixed(1)}cqw`,
                        ["--dy" as string]: `${((HOME.y - at.y) * ASPECT).toFixed(1)}cqw`,
                        ["--i" as string]: i,
                      }}
                    >
                      <span className="pain-icon">
                        <Icon width={16} height={16} />
                      </span>
                      <span className="pain-title">{item.title}</span>
                      <span className="pain-text">{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
