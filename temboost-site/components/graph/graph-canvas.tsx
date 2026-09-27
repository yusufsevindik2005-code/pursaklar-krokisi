"use client";

import {
  useEffect,
  useMemo,
  useRef,
  type ComponentType,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type SVGProps,
} from "react";
import { useIsWide } from "./hooks";
import { bezierAt, bezierPath, edgeBezier, type Bezier, type Layout } from "@/lib/graph";

export type GIcon = ComponentType<SVGProps<SVGSVGElement>>;
export type GNode = { id: string; label: string; sub?: string; icon?: GIcon; core?: boolean; variant?: string };
export type GEdge = { id: string; from: string; to: string };
export type NodeState = "idle" | "active" | "done" | "dim" | "hidden";
export type EdgeState = "idle" | "lit" | "done" | "dim" | "hidden";
export type PacketSpec = { edge: string; key: string; ms?: number; reverse?: boolean };

type Props = {
  nodes: GNode[];
  edges: GEdge[];
  wide: Layout;
  /** Optional portrait layout used below the md breakpoint. Falls back to `wide`. */
  tall?: Layout;
  nodeState?: Record<string, NodeState>;
  edgeState?: Record<string, EdgeState>;
  hot?: string | null;
  packets?: PacketSpec[];
  bind?: (id: string) => HTMLAttributes<HTMLButtonElement>;
  /** Content inside the node button. Defaults to icon + label + sub. */
  renderNode?: (n: GNode, state: NodeState) => ReactNode;
  parallax?: boolean;
  /** Decorative background particles and grid dots. */
  depth?: boolean;
  className?: string;
  children?: ReactNode;
};

/** Deterministic pseudo random, so server and client render identical particles. */
const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  x: rand(i + 1) * 100,
  y: rand(i + 41) * 100,
  s: 1 + rand(i + 81) * 2,
  o: 0.15 + rand(i + 121) * 0.35,
}));

function Packet({ p, ms, reverse }: { p: Bezier; ms: number; reverse?: boolean }) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      const [x, y] = bezierAt(p, reverse ? 1 - t : t);
      el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
      el.style.opacity = String(Math.min(1, t * 7, (1 - t) * 7));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [p, ms, reverse]);
  return (
    <g ref={ref} style={{ opacity: 0 }}>
      <circle r="2.1" className="gpacket-halo" />
      <circle r="0.85" className="gpacket" />
    </g>
  );
}

function Plot({
  layout,
  cls,
  edges,
  edgeState,
  packets,
}: {
  layout: Layout;
  cls: string;
  edges: GEdge[];
  edgeState?: Record<string, EdgeState>;
  packets?: PacketSpec[];
}) {
  const geo = useMemo(() => {
    const m: Record<string, Bezier> = {};
    for (const e of edges) {
      const a = layout.pos[e.from];
      const b = layout.pos[e.to];
      if (a && b) m[e.id] = edgeBezier(a, b);
    }
    return m;
  }, [edges, layout]);

  return (
    <svg
      className={`gsvg ${cls}`}
      viewBox={`0 0 ${layout.w} ${layout.h}`}
      aria-hidden="true"
      focusable="false"
    >
      {edges.map((e) =>
        geo[e.id] ? (
          <g key={e.id} className="gedge" data-state={edgeState?.[e.id] ?? "idle"}>
            <path className="gedge-base" d={bezierPath(geo[e.id])} />
            <path className="gedge-flow" d={bezierPath(geo[e.id])} />
          </g>
        ) : null,
      )}
      {packets?.map((pk) =>
        geo[pk.edge] ? <Packet key={pk.key} p={geo[pk.edge]} ms={pk.ms ?? 900} reverse={pk.reverse} /> : null,
      )}
    </svg>
  );
}

export function GraphCanvas({
  nodes,
  edges,
  wide,
  tall,
  nodeState,
  edgeState,
  hot,
  packets,
  bind,
  renderNode,
  parallax,
  depth = true,
  className = "",
  children,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const plot = useRef<HTMLDivElement>(null);
  const rect = useRef<DOMRect | null>(null);
  const raf = useRef(0);
  const pos = useRef({ x: 0, y: 0 });
  const t = tall ?? wide;
  const isWide = useIsWide();

  // Parallax writes a transform on just two layers. (Setting a CSS variable on the root
  // would force every node inside to re-resolve its styles on each pointer move.)
  function apply() {
    raf.current = 0;
    const { x, y } = pos.current;
    if (back.current) back.current.style.transform = `translate3d(${(x * -10).toFixed(1)}px, ${(y * -10).toFixed(1)}px, 0)`;
    if (plot.current) plot.current.style.transform = `translate3d(${(x * 5).toFixed(1)}px, ${(y * 5).toFixed(1)}px, 0)`;
  }
  function enter(e: React.PointerEvent) {
    if (!parallax || e.pointerType === "touch") return;
    rect.current = root.current?.getBoundingClientRect() ?? null;
  }
  function move(e: React.PointerEvent) {
    const r = rect.current;
    if (!parallax || !r || e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    pos.current = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 };
    if (!raf.current) raf.current = requestAnimationFrame(apply);
  }
  function leave() {
    rect.current = null;
    pos.current = { x: 0, y: 0 };
    if (!raf.current) raf.current = requestAnimationFrame(apply);
  }

  const style = { ["--ar" as string]: wide.w / wide.h, ["--tar" as string]: t.w / t.h } as CSSProperties;

  return (
    <div ref={root} className={`gcanvas ${className}`} style={style} onPointerEnter={enter} onPointerMove={move} onPointerLeave={leave}>
      {depth && (
        <div ref={back} className="gback" aria-hidden="true">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, opacity: p.o }}
            />
          ))}
        </div>
      )}

      <div ref={plot} className="gplot" data-parallax={parallax ? "" : undefined}>
        {tall ? (
          <>
            <Plot layout={tall} cls="md:hidden" edges={edges} edgeState={edgeState} packets={isWide ? undefined : packets} />
            <Plot layout={wide} cls="hidden md:block" edges={edges} edgeState={edgeState} packets={isWide ? packets : undefined} />
          </>
        ) : (
          <Plot layout={wide} cls="" edges={edges} edgeState={edgeState} packets={packets} />
        )}

        {children}

        {nodes.map((n) => {
          const state = nodeState?.[n.id] ?? "idle";
          const w = wide.pos[n.id];
          const tt = t.pos[n.id];
          if (!w || !tt) return null;
          const Icon = n.icon;
          const pos = {
            ["--x" as string]: `${(w[0] / wide.w) * 100}%`,
            ["--y" as string]: `${(w[1] / wide.h) * 100}%`,
            ["--tx" as string]: `${(tt[0] / t.w) * 100}%`,
            ["--ty" as string]: `${(tt[1] / t.h) * 100}%`,
          } as CSSProperties;
          return (
            <div
              key={n.id}
              className="gnode"
              style={pos}
              data-state={state}
              data-hot={hot === n.id ? "" : undefined}
            >
              <button
                type="button"
                className={`gpill${n.core ? " gpill-core" : ""}${n.variant ? ` gpill-${n.variant}` : ""}`}
                tabIndex={state === "hidden" ? -1 : 0}
                aria-hidden={state === "hidden" ? true : undefined}
                {...bind?.(n.id)}
              >
                {renderNode ? (
                  renderNode(n, state)
                ) : (
                  <>
                    {Icon && <Icon width={n.core ? 20 : 15} height={n.core ? 20 : 15} />}
                    <span className="gpill-text">
                      <span className="gpill-label">{n.label}</span>
                      {n.sub && <span className="gpill-sub">{n.sub}</span>}
                    </span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
