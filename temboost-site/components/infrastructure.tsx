"use client";

import { useMemo, useRef } from "react";
import { GraphCanvas, type EdgeState, type GEdge, type GNode, type NodeState } from "./graph/graph-canvas";
import { useLive, useNodeFocus, useSequence } from "./graph/hooks";
import { IconBell, IconClipboard, IconCode, IconDatabase, IconMail, IconMegaphone, IconSpark, IconUsers } from "./icons";
import { Words } from "./words";
import type { Layout } from "@/lib/graph";
import type { SystemContent } from "@/lib/system-content";

const WIDE: Layout = {
  w: 100,
  h: 62,
  pos: {
    forms: [11, 12],
    email: [11, 31],
    apis: [11, 50],
    layer: [50, 31],
    crm: [89, 8],
    db: [89, 23],
    marketing: [89, 39],
    notify: [89, 54],
  },
};
const TALL: Layout = {
  w: 100,
  h: 100,
  pos: {
    forms: [17, 9],
    email: [50, 9],
    apis: [83, 9],
    layer: [50, 38],
    crm: [27, 66],
    db: [73, 66],
    marketing: [27, 86],
    notify: [73, 86],
  },
};

const EDGES: GEdge[] = [
  { id: "forms-layer", from: "forms", to: "layer" },
  { id: "email-layer", from: "email", to: "layer" },
  { id: "apis-layer", from: "apis", to: "layer" },
  { id: "layer-crm", from: "layer", to: "crm" },
  { id: "layer-db", from: "layer", to: "db" },
  { id: "layer-marketing", from: "layer", to: "marketing" },
  { id: "layer-notify", from: "layer", to: "notify" },
];

const ICONS = {
  forms: IconClipboard,
  email: IconMail,
  apis: IconCode,
  layer: IconSpark,
  crm: IconUsers,
  db: IconDatabase,
  marketing: IconMegaphone,
  notify: IconBell,
} as const;

/** Data goes in, the layer decides, results go out. One state word per step. */
const STEPS: { edges: string[]; nodes: string[] }[] = [
  { edges: ["forms-layer"], nodes: ["forms"] },
  { edges: ["apis-layer", "email-layer"], nodes: ["apis", "email"] },
  { edges: ["layer-crm"], nodes: ["crm"] },
  { edges: ["layer-marketing"], nodes: ["marketing"] },
  { edges: ["layer-db"], nodes: ["db"] },
  { edges: ["layer-notify"], nodes: ["notify"] },
];
const LAST = STEPS.length - 1;

export function Infrastructure({ s }: { s: SystemContent["infra"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { live, reduced } = useLive(ref);
  const seq = useSequence(STEPS.length, live, { ms: 1200, hold: 1400 });
  const { focus, bind } = useNodeFocus();
  const i = reduced ? LAST : seq.i;

  const nodes: GNode[] = useMemo(
    () =>
      (Object.keys(ICONS) as (keyof typeof ICONS)[]).map((id) => ({
        id,
        label: id === "layer" ? s.layer : s.nodes[id].label,
        icon: ICONS[id],
        core: id === "layer",
        variant: id === "layer" ? "layer" : undefined,
      })),
    [s],
  );

  const nodeState: Record<string, NodeState> = { layer: i >= 0 ? "active" : "idle" };
  const edgeState: Record<string, EdgeState> = {};
  for (let k = 0; k <= i; k++) {
    for (const n of STEPS[k].nodes) nodeState[n] = k === i ? "active" : "done";
    for (const e of STEPS[k].edges) edgeState[e] = k === i ? "lit" : "done";
  }
  if (focus) for (const e of EDGES) if (e.from === focus || e.to === focus) edgeState[e.id] = "lit";

  const packets = !reduced && i >= 0
    ? STEPS[i].edges.map((e) => ({ edge: e, key: `${seq.cycle}-${i}-${e}`, ms: 950 }))
    : [];

  const stateWord = i >= 0 ? s.states[i] : s.states[0];
  const info = focus && focus !== "layer" ? s.nodes[focus] : null;

  return (
    <section
      id="infrastructure"
      aria-labelledby="infra-title"
      className="section-rule py-[clamp(1rem,4vh,2.5rem)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{s.eyebrow}</p>
          <h2
            id="infra-title"
            className="mt-2 text-[clamp(1.7rem,3.8vh,2.9rem)] font-semibold tracking-[-0.03em]"
          >
            <Words text={s.title} />
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-mute">{s.intro}</p>
        </div>

        <div ref={ref} className="reveal mt-[clamp(0.75rem,3vh,1.75rem)]">
          <div className="glass-flat rounded-3xl p-3 sm:p-6" role="img" aria-label={s.aria}>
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
              parallax
              renderNode={(n) => {
                if (n.id !== "layer") {
                  const Icon = n.icon;
                  return (
                    <>
                      {Icon && <Icon width={15} height={15} />}
                      <span>{n.label}</span>
                    </>
                  );
                }
                return (
                  <>
                    <IconSpark width={22} height={22} />
                    <span className="block text-left">
                      <span className="mono block text-[10px] tracking-[0.14em] text-white sm:text-[11px]">{s.layer}</span>
                      <span className="mt-1 block text-[10.5px] font-normal tracking-normal text-mute sm:text-[11.5px]">
                        {s.layerSub}
                      </span>
                      <span className="mono mt-2 flex items-center gap-1.5 text-[10px] tracking-[0.1em] text-accent sm:text-[11px]">
                        <span className="tick" aria-hidden="true" />
                        {stateWord}
                      </span>
                    </span>
                  </>
                );
              }}
            />
          </div>

          <div className="mono mt-3 min-h-[2.75rem] text-[11px] tracking-[0.08em] text-mute">
            {info ? (
              <p>
                <span className="text-accent-2">{info.label.toUpperCase()}</span>
                <span className="ml-3 font-sans text-[13.5px] tracking-normal text-soft">{info.text}</span>
              </p>
            ) : (
              <p>{s.hint}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
