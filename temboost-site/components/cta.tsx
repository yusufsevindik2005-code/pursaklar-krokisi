import { ChatMenu } from "./chat-menu";
import { IconMail } from "./icons";
import { Words } from "./words";
import type { Content } from "@/lib/content";
import { SITE, outlookCompose } from "@/lib/site";

/** The second half of the final scene: no box, the statement above simply turns into the question. */
export function Cta({ c }: { c: Content }) {
  const t = c.cta;
  return (
    <section id="contact" aria-labelledby="cta-title" className="relative py-[clamp(1.5rem,5vh,3rem)]">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <div className="reveal mx-auto h-px w-24 bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
        <h2
          id="cta-title"
          className="mx-auto mt-[clamp(1.25rem,4vh,2.5rem)] max-w-4xl text-[clamp(1.9rem,5.5vh,3.75rem)] font-semibold leading-[1.08] tracking-[-0.04em]"
        >
          <Words text={t.title} />
        </h2>
        <p className="reveal mx-auto mt-4 max-w-xl text-lg leading-relaxed text-mute">{t.text}</p>
        {/* the button is deliberately NOT inside a fading (.reveal) wrapper: on iOS Safari a faded ancestor of a
            .btn is not painted until the fade ends, so the button showed up late and all at once */}
        <div className="mt-[clamp(1rem,3.5vh,2rem)] flex flex-col items-center gap-4">
          <ChatMenu
            label={t.button}
            labels={t.menu}
            email={SITE.email}
            outlookHref={outlookCompose(c.header.mailSubject)}
          />
          {/* plain text on purpose: a mailto link here would do nothing on a device without a mail app */}
          <span className="reveal inline-flex select-all items-center gap-2 text-[15px] text-soft">
            <IconMail />
            {SITE.email}
          </span>
        </div>
      </div>
    </section>
  );
}
