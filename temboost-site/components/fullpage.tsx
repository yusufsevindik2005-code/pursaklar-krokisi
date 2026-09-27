"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useIsWide, useReducedMotion } from "./graph/hooks";

export type SlideDef = {
  /** Matches the section id this slide replaces, so `#id` links and the header nav keep working. */
  id: string;
  /** Sub-stages inside one slide (e.g. the Story/Showcase scenes). Defaults to 1. */
  steps?: number;
  render: (args: { stage: number; active: boolean; flat: boolean }) => ReactNode;
};

type Pos = { slide: number; sub: number };

const TRANSITION_MS = 650;
const SUBSTEP_MS = 550;

/**
 * Turns a list of sections into full-viewport scenes: the page itself never scrolls, the wheel/swipe/
 * keyboard instead step a counter and only the transform on each scene panel changes. Falls back to a
 * normal, fully scrollable document (every scene shown at its resting state) whenever the visitor has
 * asked for reduced motion, or on a narrow (phone-width) screen - a phone's address bar resizing the
 * viewport and every heading wrapping onto more lines made the locked layout too fragile to keep
 * reliably fitting one screen there, so phones get the plain scrolling page instead.
 */
export function FullpageScroll({ slides }: { slides: SlideDef[] }) {
  const reduced = useReducedMotion();
  const wide = useIsWide();
  const locked = !reduced && wide;
  const lockedRef = useRef(locked);
  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  const [pos, setPos] = useState<Pos>({ slide: 0, sub: 0 });
  const posRef = useRef(pos);
  useEffect(() => {
    posRef.current = pos;
  }, [pos]);

  const animating = useRef(false);
  const rootRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  const stepsOf = (i: number) => slides[i]?.steps ?? 1;

  function move(dir: 1 | -1) {
    if (animating.current) return;
    const cur = posRef.current;
    let { slide, sub } = cur;
    const steps = stepsOf(slide);
    let slideChanged = false;
    if (dir === 1) {
      if (sub < steps - 1) sub += 1;
      else if (slide < slides.length - 1) {
        slide += 1;
        sub = 0;
        slideChanged = true;
      } else return;
    } else {
      if (sub > 0) sub -= 1;
      else if (slide > 0) {
        slide -= 1;
        sub = stepsOf(slide) - 1;
        slideChanged = true;
      } else return;
    }
    animating.current = true;
    window.setTimeout(() => {
      animating.current = false;
    }, slideChanged ? TRANSITION_MS : SUBSTEP_MS);
    setPos({ slide, sub });
  }

  // can the active scene's own content still scroll in this direction? if so, let it - only step
  // between scenes once the visitor has actually reached that edge. A small tolerance ignores
  // sub-pixel rounding overflow (fonts, zoom levels) that a wheel/touch gesture would clear in one
  // move anyway, but that a keyboard press can never clear since it never scrolls the inner box.
  const OVERFLOW_TOLERANCE = 8;
  function nativeScrollAvailable(dir: 1 | -1) {
    const el = innerRef.current;
    if (!el || el.scrollHeight <= el.clientHeight + OVERFLOW_TOLERANCE) return false;
    if (dir === 1) return el.scrollTop + el.clientHeight < el.scrollHeight - OVERFLOW_TOLERANCE;
    return el.scrollTop > OVERFLOW_TOLERANCE;
  }

  // a reload, a browser back/forward navigation or an incoming #hash can leave the real document
  // scrolled - the browser restores that position itself, sometimes after this component has already
  // mounted. Once locked (overflow:hidden) that offset is stuck forever and hides whatever sat above
  // it (the header). useLayoutEffect + turning off the browser's own restoration both run before the
  // reader can see a frame, so neither one wins a race against us.
  useLayoutEffect(() => {
    if (!locked) return;
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const root = document.documentElement;
    root.classList.add("fp-locked");
    window.scrollTo(0, 0);
    const hash = window.location.hash.slice(1);
    const idx = hash ? slides.findIndex((s) => s.id === hash) : -1;
    if (idx >= 0) setPos({ slide: idx, sub: 0 });
    return () => root.classList.remove("fp-locked");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locked]);

  // belt and suspenders: some browsers restore scroll asynchronously, after paint - if that ever wins
  // the race, snap back to the top rather than leaving the header permanently hidden.
  useEffect(() => {
    if (!locked) return;
    const onScroll = () => {
      if (window.scrollY !== 0) window.scrollTo(0, 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [locked]);

  // wheel + touch: registered directly on the DOM node (not React's onWheel/onTouchMove, which are
  // passive by default) so preventDefault actually stops the page from scrolling underneath.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (!lockedRef.current) return;
      const dir: 1 | -1 | 0 = e.deltaY > 4 ? 1 : e.deltaY < -4 ? -1 : 0;
      if (dir === 0) return;
      if (nativeScrollAvailable(dir)) return;
      e.preventDefault();
      move(dir);
    };

    let touchY = 0;
    let touchDir: 1 | -1 = 1;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!lockedRef.current) return;
      const y = e.touches[0]?.clientY ?? touchY;
      const dy = touchY - y;
      if (Math.abs(dy) < 8) return;
      touchDir = dy > 0 ? 1 : -1;
      if (nativeScrollAvailable(touchDir)) return;
      e.preventDefault();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!lockedRef.current) return;
      const y = e.changedTouches[0]?.clientY ?? touchY;
      const dy = touchY - y;
      if (Math.abs(dy) < 42) return;
      if (nativeScrollAvailable(touchDir)) return;
      move(touchDir);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lockedRef.current) return;
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      const typing =
        tag === "input" || tag === "textarea" || tag === "select" || (document.activeElement as HTMLElement | null)?.isContentEditable;
      if (typing) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        if (!nativeScrollAvailable(1)) move(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        if (!nativeScrollAvailable(-1)) move(-1);
      } else if (e.key === " " && tag !== "button" && tag !== "a") {
        e.preventDefault();
        if (!nativeScrollAvailable(1)) move(1);
      } else if (e.key === "Home") {
        e.preventDefault();
        setPos({ slide: 0, sub: 0 });
      } else if (e.key === "End") {
        e.preventDefault();
        const last = slides.length - 1;
        setPos({ slide: last, sub: stepsOf(last) - 1 });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  // header nav / footer / in-copy links all use plain #id anchors; jump the scene instead of letting
  // the browser try to scroll to an element that is no longer in normal document flow.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!lockedRef.current) return;
      const a = (e.target as HTMLElement).closest("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#")) return;
      if (a.pathname !== window.location.pathname) return;
      const id = href.slice(1);
      const idx = id === "top" ? 0 : slides.findIndex((s) => s.id === id);
      if (idx < 0) return;
      e.preventDefault();
      animating.current = true;
      window.setTimeout(() => {
        animating.current = false;
      }, TRANSITION_MS);
      setPos({ slide: idx, sub: 0 });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [slides]);

  useEffect(() => {
    if (!locked) return;
    const id = slides[pos.slide]?.id;
    if (!id) return;
    const url = `${window.location.pathname}${window.location.search}#${id}`;
    window.history.replaceState(null, "", url);
  }, [locked, pos.slide, slides]);

  if (!locked) {
    return (
      <main id="main-content">
        {slides.map((s) => (
          <div key={s.id}>{s.render({ stage: Math.max(0, (s.steps ?? 1) - 1), active: true, flat: true })}</div>
        ))}
      </main>
    );
  }

  return (
    <main id="main-content" ref={rootRef} className="fp-root">
      {slides.map((s, idx) => {
        const isActive = idx === pos.slide;
        return (
          <div
            key={s.id}
            className="fp-slide"
            style={{ transform: `translateY(${(idx - pos.slide) * 100}%)` }}
            aria-hidden={!isActive}
            inert={!isActive}
          >
            <div className="fp-slide-inner" ref={isActive ? innerRef : undefined}>
              {s.render({ stage: isActive ? pos.sub : 0, active: isActive, flat: false })}
            </div>
          </div>
        );
      })}
    </main>
  );
}
