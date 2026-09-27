import { Fragment } from "react";

type Mode = "view" | "load" | "scrub";

/**
 * Headline motion, chosen for cost:
 *  - "load"  the hero title rises word by word when the page opens (about ten small elements, one pass)
 *  - "view"  a section title rises as a single piece, once, when it reaches the screen (see Motion)
 *  - "scrub" a connecting sentence lights up word by word as it crosses the screen
 * Without script or scroll-timeline support the text simply shows, fully readable.
 */
export function Words({
  text,
  mode = "view",
  start = 0,
  gradient = false,
}: {
  text: string;
  mode?: Mode;
  start?: number;
  gradient?: boolean;
}) {
  if (mode === "view") return <span className="words-view">{text}</span>;

  const words = text.split(" ");
  return (
    <span
      className={`words words-${mode}${gradient ? " words-grad" : ""}`}
      style={{ ["--n" as string]: words.length }}
    >
      {words.map((w, i) => (
        <Fragment key={`${i}-${w}`}>
          <span className="wd">
            <i style={{ ["--w" as string]: start + i }}>{w}</i>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
