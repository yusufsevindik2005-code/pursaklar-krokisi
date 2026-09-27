"use client";

import { useEffect } from "react";

/**
 * Small pointer effects for devices with a real mouse. Nothing runs on touch screens or when the visitor
 * prefers reduced motion. Everything is written straight to `translate` (never to a CSS variable on a big
 * parent), so the browser only re-composites a few layers.
 *
 *  1. Hero depth: the background layers drift a few pixels against the pointer, at different speeds.
 *  2. Magnetic lean: a button, or the showcase piece the pointer is over, leans slightly toward it.
 *     For the showcase this is a second, optional layer on top of the scroll-driven assembly — it
 *     never drives anything by itself, and `pointer-events: none` on a build that isn't on screen
 *     already keeps this from ever touching a piece the visitor can't see.
 */
export function Motion() {
  // One-shot reveals: headings, cards, steps and section threads start hidden (only once this script has
  // marked the page) and play their CSS transition a single time when they reach the screen.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const selector = ".words-view, .reveal, .reveal-card, .thread";

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );

    const seen = new WeakSet<Element>();

    document.documentElement.classList.add("mo");
    // measured once, here, right after mount: whatever is already on screen shows immediately, with
    // no animation, so nothing flashes at load
    for (const el of document.querySelectorAll<HTMLElement>(selector)) {
      seen.add(el);
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) el.classList.add("is-in");
      else io.observe(el);
    }

    // the fullpage controller renders an optimistic first guess (locked), then - once it knows the
    // real viewport width and motion preference - swaps in a whole second tree (a normal scrolling
    // page on a phone, or with reduced motion). A .reveal element born in that second tree would
    // otherwise never be found by the one-time scan above, and would just sit hidden forever. Route
    // it through the observer rather than measuring it here mid-mutation (before the browser has
    // necessarily settled layout for it) - an already-visible element still gets its first
    // IntersectionObserver callback almost immediately, it just plays a short entrance instead of
    // popping straight in.
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          const targets = node.matches(selector) ? [node] : Array.from(node.querySelectorAll<HTMLElement>(selector));
          for (const el of targets) {
            if (seen.has(el)) continue;
            seen.add(el);
            io.observe(el);
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.documentElement.classList.remove("mo");
    };
  }, []);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const hero = document.getElementById("hero");
    const layers = hero ? Array.from(hero.querySelectorAll<HTMLElement>("[data-depth]")) : [];
    // hero visibility is tracked by an observer, so the pointer handler never measures the page
    let heroOnScreen = true;
    const heroIo = hero ? new IntersectionObserver(([e]) => (heroOnScreen = e.isIntersecting)) : null;
    if (hero) heroIo?.observe(hero);
    let frame = 0;
    let lean: HTMLElement | null = null;
    let px = 0;
    let py = 0;
    let target: EventTarget | null = null;
    const clearLean = (el: HTMLElement) => {
      if (el.classList.contains("show-node")) el.style.transform = "";
      else el.style.translate = "";
    };

    const apply = () => {
      frame = 0;

      if (heroOnScreen && layers.length) {
        const nx = (px / window.innerWidth) * 2 - 1;
        const ny = (py / window.innerHeight) * 2 - 1;
        for (const el of layers) {
          const d = Number(el.dataset.depth) || 0;
          el.style.translate = `${(-nx * d).toFixed(1)}px ${(-ny * d).toFixed(1)}px`;
        }
      }

      const leanTarget = (target as HTMLElement | null)?.closest?.<HTMLElement>(".btn, .show-node") ?? null;
      if (lean && lean !== leanTarget) {
        clearLean(lean);
        lean = null;
      }
      if (leanTarget) {
        const b = leanTarget.getBoundingClientRect();
        const dx = px - (b.left + b.width / 2);
        const dy = py - (b.top + b.height / 2);
        // showcase pieces are wider than a button, so they lean a little less per pixel of offset
        const node = leanTarget.classList.contains("show-node");
        const clamp = (n: number) => Math.max(node ? -5 : -6, Math.min(node ? 5 : 6, n));
        const x = clamp(dx * (node ? 0.07 : 0.16)).toFixed(1);
        const y = clamp(dy * (node ? 0.09 : 0.22)).toFixed(1);
        // a showcase piece already animates `translate` for the scroll-driven assembly (slow, staggered);
        // the lean writes to `transform` instead, a separate property with its own fast transition (see CSS),
        // so hovering never fights or waits on that assembly timing
        if (node) leanTarget.style.transform = `translate(${x}px, ${y}px)`;
        else leanTarget.style.translate = `${x}px ${y}px`;
        lean = leanTarget;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      px = e.clientX;
      py = e.clientY;
      target = e.target;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      target = null;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      heroIo?.disconnect();
      for (const el of layers) el.style.translate = "";
      if (lean) clearLean(lean);
    };
  }, []);

  return null;
}
