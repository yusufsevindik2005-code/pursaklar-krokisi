"use client";

import { useCallback, useEffect, useLayoutEffect, useState, type RefObject } from "react";

/** True while the visitor has asked the OS/browser for reduced motion.
 *  useLayoutEffect (not useEffect), like useIsWide below: together they pick the locked (desktop) or
 *  flat tree in FullpageScroll, and settling that before the first paint keeps a phone from painting
 *  the desktop tree for a frame. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/**
 * True while the element is on screen, the tab is visible and the visitor has not asked for reduced motion.
 * Every animated visual runs only when this is true, so nothing burns CPU off screen.
 */
export function useLive(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return { live: inView && visible && !reduced, reduced };
}

/**
 * Steps through 0..len-1, holds on the last step, briefly resets to -1, then repeats.
 * Pauses whenever `run` is false.
 */
export function useSequence(len: number, run: boolean, opts?: { ms?: number; hold?: number; idle?: number }) {
  const { ms = 1150, hold = 1000, idle = 250 } = opts ?? {};
  const [i, setI] = useState(-1);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!run) return;
    const wait = i === -1 ? idle : i === len - 1 ? hold : ms;
    const id = window.setTimeout(() => {
      if (i === len - 1) {
        setI(-1);
        setCycle((c) => c + 1);
      } else {
        setI(i + 1);
      }
    }, wait);
    return () => window.clearTimeout(id);
  }, [run, i, len, ms, hold, idle]);

  return { i, cycle, setI };
}

/** True from the md breakpoint up. Lets a visual run its packets in the visible layout only. */
export function useIsWide() {
  const [wide, setWide] = useState(true);
  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

/** Hover / keyboard focus / tap-to-pin for graph nodes. `focus` is the node to describe. */
export function useNodeFocus() {
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  const bind = useCallback(
    (id: string) => ({
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") setHover(id);
      },
      onPointerLeave: () => setHover(null),
      onFocus: () => setHover(id),
      onBlur: () => setHover(null),
      onClick: () => setPinned((p) => (p === id ? null : id)),
    }),
    [],
  );

  return { focus: hover ?? pinned, pinned, bind, clear: () => setPinned(null) };
}
