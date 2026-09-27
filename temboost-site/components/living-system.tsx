"use client";

import { useMemo, useRef } from "react";
import { GraphCanvas, type EdgeState, type GEdge, type GNode, type NodeState } from "./graph/graph-canvas";
import { useLive, useNodeFocus, useSequence } from "./graph/hooks";
import { IconChart, IconDatabase, IconFlow, IconInbox, IconMegaphone, IconSpark, IconUsers } from "./icons";
import type { Layout } from "@/lib/graph";
import type { SystemContent } from "@/lib/system-content";

const WIDE: Layout = {
  w: 100,
  h: 92,
  pos: {
    lead: [9, 48],
    data: [31, 48],
    ai: [56, 48],
    workflow: [56, 12],
    crm: [86, 24],
    marketing: [86, 66],
    analytics: [56, 84],
  },
};

const EDGES: GEdge[] = [
  { id: "lead-data", from: "lead", to: "data" },
  { id: "data-ai", from: "data", to: "ai" },
  { id: "ai-workflow", from: "ai", to: "workflow" },
  { id: "workflow-crm", from: "workflow", to: "crm" },
  { id: "ai-marketing", from: "ai", to: "marketing" },
  { id: "ai-analytics", from: "ai", to: "analytics" },
];

const ICONS = {
  lead: IconInbox,
  data: IconDatabase,
  ai: IconSpark,
  workflow: IconFlow,
  crm: IconUsers,
  marketing: IconMegaphone,
  analytics: IconChart,
} as const;

/** One run of the demo: which nodes glow and which connector carries data at each step. */
const STEPS: { active: string[]; edge: string | null }[] = [
  { active: ["lead"], edge: null },
  { active: ["data"], edge: "lead-data" },
  { active: ["ai"], edge: "data-ai" },
  { active: ["ai", "workflow"], edge: "ai-workflow" },
  { active: ["workflow"], edge: null },
  { active: ["crm"], edge: "workflow-crm" },
  { active: ["marketing"], edge: "ai-marketing" },
  { active: ["analytics"], edge: "ai-analytics" },
];
const LAST = STEPS.length - 1;

export function LivingSystem({ s }: { s: SystemContent["hero"] }) {
  const ref = useRef<HTMLElement>(null);
  const { live, reduced } = useLive(ref);
  const seq = useSequence(STEPS.length, live);
  const { focus, bind } = useNodeFocus();

  const i = reduced ? LAST : seq.i;
  const cycle = seq.cycle;

  const nodes: GNode[] = useMemo(
    () =>
      (Object.keys(ICONS) as (keyof typeof ICONS)[]).map((id) => ({
        id,
        label: s.nodes[id].label,
        icon: ICONS[id],
        core: id === "ai",
      })),
    [s],
  );

  const nodeState: Record<string, NodeState> = {};
  const edgeState: Record<string, EdgeState> = {};
  for (let k = 0; k < i; k++) {
    for (const n of STEPS[k].active) nodeState[n] = "done";
    const e = STEPS[k].edge;
    if (e) edgeState[e] = "done";
  }
  if (i >= 0) {
    for (const n of STEPS[i].active) nodeState[n] = "active";
    const e = STEPS[i].edge;
    if (e) edgeState[e] = "lit";
  }
  if (focus) {
    for (const e of EDGES) if (e.from === focus || e.to === focus) edgeState[e.id] = "lit";
  }

  const packets =
    !reduced && i >= 0 && STEPS[i].edge
      ? [{ edge: STEPS[i].edge as string, key: `${cycle}-${i}`, ms: 900 }]
      : [];

  const engineOn = i >= 2 && i <= 6;
  const info = focus ? s.nodes[focus] : null;
  const recent = i < 0 ? [] : s.steps.slice(Math.max(0, i - 2), i + 1);
  const at = WIDE.pos.ai;
  const ringPos = {
    ["--x" as string]: `${(at[0] / WIDE.w) * 100}%`,
    ["--y" as string]: `${(at[1] / WIDE.h) * 100}%`,
  } as React.CSSProperties;

  const bars = Array.from({ length: 18 }, (_, k) => 18 + ((k * 37 + (i + 2) * 53 + cycle * 11) % 72));

  return (
    <figure ref={ref} className="relative w-full" aria-label={s.aria}>
      <p className="sr-only">{s.summary}</p>

      <div className="mono mb-3 flex items-center justify-between gap-3 text-[10.5px] tracking-[0.12em] text-mute">
        <span className="inline-flex items-center gap-2">
          <span className="tick" aria-hidden="true" />
          {s.status}
        </span>
        <span className="hidden rounded-full border border-line px-2.5 py-1 min-[420px]:inline">{s.demo}</span>
      </div>

      <div className="glass-flat overflow-hidden rounded-3xl p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)] sm:p-3">
        <GraphCanvas
          nodes={nodes}
          edges={EDGES}
          wide={WIDE}
          nodeState={nodeState}
          edgeState={edgeState}
          hot={focus}
          packets={packets}
          bind={bind}
          parallax
        >
          <span className="gring" style={{ ...ringPos, width: "40%" }} data-on={engineOn ? "" : undefined} />
          <span
            className="gring"
            style={{ ...ringPos, width: "62%", animationDelay: "0.8s" }}
            data-on={engineOn ? "" : undefined}
          />
        </GraphCanvas>
      </div>

      {/* readout: current step, or the node being explored */}
      <div className="mono mt-3 min-h-[8.75rem] rounded-2xl border border-line bg-panel/70 p-4 text-[11.5px] leading-relaxed">
        {info ? (
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold tracking-[0.14em] text-accent-2">{info.label}</span>
              {info.verbs.map((v) => (
                <span
                  key={v}
                  className="rounded-md border border-accent-2/25 bg-accent-2/10 px-2 py-0.5 text-[10.5px] tracking-[0.08em] text-accent-2"
                >
                  {v}
                </span>
              ))}
            </div>
            <p className="mt-3 max-w-md font-sans text-[13.5px] leading-relaxed text-soft">{info.blurb}</p>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="tracking-[0.12em] text-mute">
                {s.workflow} <span className="text-soft">{s.workflowName}</span>
              </span>
              <span className={engineOn ? "text-accent" : "text-mute"}>
                {s.engine} <span className="font-semibold">{engineOn ? s.engineOn : s.engineOff}</span>
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="tabular-nums text-mute">
                {String(Math.max(i + 1, 0)).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
              </span>
              <span className="text-[13px] font-semibold tracking-[0.1em] text-white">
                {i >= 0 ? s.steps[i].title : s.idle}
              </span>
              {i >= 0 && <span className="text-accent">{s.steps[i].state}</span>}
            </div>
            <ul className="mt-3 space-y-0.5 text-mute">
              {recent.map((r, k) => (
                <li key={r.log} className={k === recent.length - 1 ? "text-soft" : ""}>
                  <span className="text-accent/70">›</span> {r.log}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mono mt-3 flex items-center justify-between gap-4 text-[10.5px] tracking-[0.12em] text-mute">
        <span>{s.hint}</span>
        <span className="hidden items-center gap-3 sm:flex" aria-hidden="true">
          <span className="flex h-5 items-end gap-[3px]">
            {bars.map((h, k) => (
              <span key={k} className="spark-bar" style={{ height: `${h}%` }} />
            ))}
          </span>
          <span className="tabular-nums">
            {s.runs} {String(cycle).padStart(4, "0")}
          </span>
        </span>
      </div>
    </figure>
  );
}
