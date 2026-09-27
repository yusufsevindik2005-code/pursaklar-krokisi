"use client";

import { About } from "./about";
import { Converge } from "./converge";
import { CraftProcess, CraftSolutions } from "./craft";
import { Cta } from "./cta";
import { Footer } from "./footer";
import { FullpageScroll, type SlideDef } from "./fullpage";
import { Header } from "./header";
import { Hero } from "./hero";
import { Infrastructure } from "./infrastructure";
import { Motion } from "./motion";
import { Showcase } from "./showcase";
import { Spotlight } from "./spotlight";
import { Story, STORY_STAGES } from "./story";
import { UseCase } from "./usecase";
import { CONTENT } from "@/lib/content";
import type { Lang } from "@/lib/site";
import { SYSTEM } from "@/lib/system-content";

/**
 * One argument, one line of thought:
 *   promise (hero) → the problem grows into one system (story) → what I do and how (craft)
 *   → the system deciding, and what sits under it → who I am → what I built (showcase, which ends
 *   at Contact) → the final scene, footer included. The page itself never scrolls: each of these is
 * a full-screen scene and the wheel/swipe/keyboard step between them (see fullpage.tsx). A visitor
 * with reduced motion set gets every scene at its resting state in one normal, scrollable document
 * instead - locking the viewport is itself a motion decision.
 */
export function Home({ lang }: { lang: Lang }) {
  const c = CONTENT[lang];
  const s = SYSTEM[lang];

  const slides: SlideDef[] = [
    {
      id: "hero",
      render: () => (
        <div className="flex h-full flex-col">
          <Header lang={lang} c={c} />
          <div className="min-h-0 flex-1">
            <Hero c={c} s={s} />
          </div>
        </div>
      ),
    },
    {
      id: "system",
      steps: STORY_STAGES,
      render: ({ stage, active, flat }) => (
        <Story p={c.problem} s={s.evolution} status={s.hero.status} stage={stage} active={active} flat={flat} />
      ),
    },
    { id: "solutions", render: () => <CraftSolutions c={c} /> },
    { id: "process", render: () => <CraftProcess c={c} /> },
    { id: "example", render: () => <UseCase s={s.builder} /> },
    { id: "infrastructure", render: () => <Infrastructure s={s.infra} /> },
    { id: "about", render: () => <About c={c} /> },
    {
      id: "work",
      steps: c.work.items.length + 1,
      render: ({ stage, active, flat }) => <Showcase w={c.work} stage={stage} active={active} flat={flat} />,
    },
    { id: "converge", render: ({ active }) => <Converge s={s} active={active} /> },
    {
      id: "contact",
      render: () => (
        <div>
          <Cta c={c} />
          <Footer c={c} />
        </div>
      ),
    },
  ];

  return (
    <div id="top">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        {c.skip}
      </a>
      <FullpageScroll slides={slides} />
      <Spotlight />
      <Motion />
    </div>
  );
}
