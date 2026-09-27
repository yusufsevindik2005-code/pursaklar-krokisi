"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GraphCanvas, type EdgeState, type GEdge, type GNode, type NodeState } from "./graph/graph-canvas";
import { useLive, useNodeFocus, useSequence } from "./graph/hooks";
import { IconBell, IconDatabase, IconFilter, IconInbox, IconMail, IconSpark } from "./icons";
import { bezierAt, edgeBezier, type Layout } from "@/lib/graph";
import type { SystemContent } from "@/lib/system-content";

type Branch = "yes" | "no";

const WIDE: Layout = {
  w: 100,
  h: 46,
  pos: {
    trigger: [9, 23],
    ai: [28, 23],
    cond: [48, 23],
    crm: [70, 9],
    notify: [90, 9],
    nurture: [70, 37],
  },
};
const TALL: Layout = {
  w: 100,
  h: 124,
  pos: {
    trigger: [50, 9],
    ai: [50, 34],
    cond: [50, 59],
    crm: [26, 87],
    nurture: [74, 87],
    notify: [26, 113],
  },
};

const EDGES: GEdge[] = [
  { id: "trigger-ai", from: "trigger", to: "ai" },
  { id: "ai-cond", from: "ai", to: "cond" },
  { id: "cond-crm", from: "cond", to: "crm" },
  { id: "cond-nurture", from: "cond", to: "nurture" },
  { id: "crm-notify", from: "crm", to: "notify" },
];

const PATHS: Record<Branch, string[]> = {
  yes: ["trigger", "ai", "cond", "crm", "notify"],
  no: ["trigger", "ai", "cond", "nurture"],
};
const OTHER: Record<Branch, string[]> = { yes: ["nurture"], no: ["crm", "notify"] };
const ICONS = { trigger: IconInbox, ai: IconSpark, cond: IconFilter, crm: IconDatabase, notify: IconBell, nurture: IconMail };

const edgeInto = (to: string) => EDGES.find((e) => e.to === to)?.id ?? null;

/** Midpoint of a connector, as CSS position variables for the YES / NO tags. */
function tagPos(edge: string) {
  const e = EDGES.find((x) => x.id === edge)!;
  const at = (l: Layout) => bezierAt(edgeBezier(l.pos[e.from], l.pos[e.to]), 0.5);
  const w = at(WIDE);
  const t = at(TALL);
  return {
    ["--x" as string]: `${(w[0] / WIDE.w) * 100}%`,
    ["--y" as string]: `${(w[1] / WIDE.h) * 100}%`,
    ["--tx" as string]: `${(t[0] / TALL.w) * 100}%`,
    ["--ty" as string]: `${(t[1] / TALL.h) * 100}%`,
  } as React.CSSProperties;
}

export function WorkflowBuilder({ s }: { s: SystemContent["builder"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { live, reduced } = useLive(ref);
  const [branch, setBranch] = useState<Branch>("yes");
  const [auto, setAuto] = useState(true);
  const { focus, bind } = useNodeFocus();

  const path = PATHS[branch];
  const seq = useSequence(path.length, live, { ms: 1250, hold: 1400 });
  const i = reduced ? path.length - 1 : seq.i;

  // while nobody has picked a lead type, alternate between the two outcomes
  useEffect(() => {
    if (auto && seq.cycle > 0) setBranch((b) => (b === "yes" ? "no" : "yes"));
  }, [seq.cycle, auto]);

  function pick(b: Branch) {
    setAuto(false);
    setBranch(b);
    seq.setI(-1);
  }

  const nodes: GNode[] = useMemo(
    () =>
      (Object.keys(ICONS) as (keyof typeof ICONS)[]).map((id) => ({
        id,
        label: s.nodes[id].title,
        icon: ICONS[id],
        variant: id === "cond" ? "card gpill-cond" : "card",
      })),
    [s],
  );

  const nodeState: Record<string, NodeState> = {};
  const edgeState: Record<string, EdgeState> = {};
  for (const id of OTHER[branch]) nodeState[id] = "dim";
  for (const e of EDGES) if (OTHER[branch].includes(e.to) || (e.from === "crm" && branch === "no")) edgeState[e.id] = "dim";
  for (let k = 0; k <= i; k++) {
    nodeState[path[k]] = k === i ? "active" : "done";
    const e = k > 0 ? edgeInto(path[k]) : null;
    if (e) edgeState[e] = k === i ? "lit" : "done";
  }
  if (focus) for (const e of EDGES) if (e.from === focus || e.to === focus) edgeState[e.id] = "lit";

  const activeEdge = i > 0 ? edgeInto(path[i]) : null;
  const packets = !reduced && activeEdge ? [{ edge: activeEdge, key: `${seq.cycle}-${branch}-${i}`, ms: 950 }] : [];

  const shown = focus ?? (i >= 0 ? path[i] : null);
  const card = shown ? s.nodes[shown] : null;
  const logs = i < 0 ? [] : path.slice(0, i + 1).map((id) => (id === "cond" ? `${s.logs.cond}: ${branch === "yes" ? s.yes : s.no}` : s.logs[id]));

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-3xl border border-line bg-panel shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]"
    >
      {/* window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-white/[0.03] px-5 py-2.5">
        <div className="flex items-center gap-4">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          <span className="text-[13.5px] font-medium text-soft">{s.windowTitle}</span>
          <span className="mono hidden text-[10.5px] tracking-[0.12em] text-mute sm:inline">{s.workflowTag}</span>
        </div>
        <span className="mono inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 text-[11px] tracking-[0.08em] text-accent">
          <span className="tick" aria-hidden="true" />
          {s.status}
        </span>
      </div>

      {/* simulate a lead */}
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-2">
        <span className="mono text-[10.5px] tracking-[0.12em] text-mute">{s.intentLabel}</span>
        <div className="inline-flex rounded-full border border-line bg-white/[0.03] p-1" role="group" aria-label={s.intentLabel}>
          {(["yes", "no"] as const).map((b) => (
            <button
              key={b}
              type="button"
              aria-pressed={branch === b}
              onClick={() => pick(b)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                branch === b ? "bg-accent text-[#04150a]" : "text-soft hover:text-white"
              }`}
            >
              {b === "yes" ? s.high : s.low}
            </button>
          ))}
        </div>
      </div>

      {/* canvas */}
      <div className="canvas-dots px-4 py-[clamp(0.75rem,2.5vh,1.5rem)] sm:px-6" role="img" aria-label={s.aria}>
        <GraphCanvas
          nodes={nodes}
          edges={EDGES}
          wide={WIDE}
          tall={TALL}
          nodeState={nodeState}
          edgeState={edgeState}
          hot={focus}
          packets={packets}
          bind={bind}
          depth={false}
          renderNode={(n) => {
            const info = s.nodes[n.id];
            const Icon = n.icon;
            return (
              <>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/10 ring-1 ring-inset ring-accent/20">
                  {Icon && <Icon width={16} height={16} />}
                </span>
                <span className="min-w-0">
                  <span className="mono block text-[9.5px] font-semibold uppercase tracking-[0.1em] text-mute">{info.tag}</span>
                  <span className="mt-1 block text-[12.5px] font-semibold leading-tight tracking-normal text-white sm:text-[13.5px]">
                    {info.title}
                  </span>
                  <span className="card-note mt-1 text-[11.5px] font-normal leading-snug tracking-normal text-mute">
                    {info.note}
                  </span>
                </span>
              </>
            );
          }}
        >
          <span className="gtag mono" style={tagPos("cond-crm")} data-on={branch === "yes" && i >= 3 ? "" : undefined}>
            {s.yes}
          </span>
          <span className="gtag mono" style={tagPos("cond-nurture")} data-on={branch === "no" && i >= 3 ? "" : undefined}>
            {s.no}
          </span>
        </GraphCanvas>
      </div>

      {/* detail + log */}
      <div className="grid gap-px border-t border-line bg-line md:grid-cols-2">
        <div className="min-h-[4.5rem] bg-panel px-5 py-2.5">
          {card ? (
            <>
              <p className="mono text-[10.5px] tracking-[0.12em] text-accent-2">{card.tag}</p>
              <p className="mt-1.5 text-[15px] font-semibold tracking-[-0.01em]">{card.title}</p>
              <p className="mt-1 max-w-md text-[13.5px] leading-relaxed text-mute">{card.detail}</p>
            </>
          ) : (
            <p className="text-[13.5px] text-mute">{s.hint}</p>
          )}
        </div>
        <div className="mono min-h-[4.5rem] bg-panel px-5 py-2.5 text-[11.5px] leading-relaxed">
          <p className="flex items-center justify-between text-[10.5px] tracking-[0.12em] text-mute">
            <span>{s.logLabel}</span>
            <span>{s.logNote}</span>
          </p>
          <ul className="mt-2 space-y-0.5 text-mute">
            {logs.map((l, k) => (
              <li key={l} className={k === logs.length - 1 ? "text-soft" : ""}>
                <span className="text-accent/70">›</span> {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
