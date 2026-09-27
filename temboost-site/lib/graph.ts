// Geometry helpers shared by every "system" visual (hero, scroll story, builder, infrastructure).
// Coordinates live in a layout space (w x h units) so the SVG and the HTML nodes share one grid.

export type Pt = [number, number];
export type Bezier = [Pt, Pt, Pt, Pt];
export type Layout = { w: number; h: number; pos: Record<string, Pt> };

/** Smooth connector between two nodes. Horizontal tangents for wide gaps, vertical for tall ones. */
export function edgeBezier(a: Pt, b: Pt): Bezier {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  if (Math.abs(dx) >= Math.abs(dy)) {
    const m = dx / 2;
    return [a, [a[0] + m, a[1]], [b[0] - m, b[1]], b];
  }
  const m = dy / 2;
  return [a, [a[0], a[1] + m], [b[0], b[1] - m], b];
}

export const bezierPath = (p: Bezier) =>
  `M${p[0][0]} ${p[0][1]} C${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]} ${p[3][0]} ${p[3][1]}`;

export function bezierAt(p: Bezier, t: number): Pt {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [
    w[0] * p[0][0] + w[1] * p[1][0] + w[2] * p[2][0] + w[3] * p[3][0],
    w[0] * p[0][1] + w[1] * p[1][1] + w[2] * p[2][1] + w[3] * p[3][1],
  ];
}
