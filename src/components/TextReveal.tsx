"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clients } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// PLACEHOLDER copy
const COPY =
  "We keep Hunter Valley moving, from the first service to the next set of keys. Three trusted names under one roof, so you can focus on the road ahead while we take care of everything else.";

const clientStyles = [
  "font-sans text-[22px] tracking-normal",
  "font-mono text-[13px] tracking-[0.3em] uppercase",
  "font-sans text-[15px] tracking-[0.12em] uppercase font-medium",
  "font-sans text-[22px]",
  "font-mono text-[18px]",
];

function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 36"
      className="h-8 w-auto text-ink/70"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden
    >
      <path d="M12 2C6 8 4 18 9 34" />
      <path d="M10 7c-3-1-5 0-6 2 2 1 5 0 6-2Z" />
      <path d="M8 13c-3-1-5 0-6 2 2 1 5 0 6-2Z" />
      <path d="M7 19c-3-1-5 1-5 3 2 0 5-1 5-3Z" />
      <path d="M7 25c-3 0-4 2-4 4 2 0 4-2 4-4Z" />
    </svg>
  );
}

export default function TextReveal() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray<HTMLElement>("[data-char]");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      // Pin the section: the page holds here until every letter has been read,
      // then scrolling continues as normal.
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight * 1.6, chars.length * 7)}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
        // Each letter goes grey -> blue -> navy. With the stagger, this leaves a
        // band of ~8 blue letters at the leading edge and navy text behind it.
        .set(chars, { color: "#cfd4dc" })
        .to(chars, {
          keyframes: { color: ["#cfd4dc", "#3265e2", "#3265e2", "#16233b"], easeEach: "none" },
          ease: "none",
          stagger: 0.02,
          duration: 0.2,
        })
        .to({}, { duration: 0.6 }); // short hold once fully revealed
    }, root);
    return () => ctx.revert();
  }, []);

  const strip = Array.from({ length: 10 }, (_, i) => ({
    name: clients[i % clients.length],
    style: clientStyles[i % clientStyles.length],
  }));

  return (
    <section
      id="about"
      ref={root}
      className="dot-grid relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-bg"
    >
      <div className="mx-auto flex max-w-[1120px] flex-1 items-center px-6 pt-20">
        <p
          data-reveal
          className="text-center font-sans text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.18] tracking-[-0.025em] text-ghost motion-reduce:text-ink"
        >
          {COPY.split(" ").map((w, i) => (
            <Fragment key={i}>
              <span className="inline-block whitespace-nowrap">
                {w.split("").map((ch, j) => (
                  <span key={j} data-char>
                    {ch}
                  </span>
                ))}
              </span>{" "}
            </Fragment>
          ))}
        </p>
      </div>

      {/* PLACEHOLDER client logo strip */}
      <div className="flex items-center gap-6 pb-12 pl-6">
        <div className="flex shrink-0 items-center gap-1.5 text-center text-[12px] leading-tight text-ink/85">
          <Laurel />
          <span>
            Trusted by
            <br />
            Hunter Valley
          </span>
          <Laurel flip />
        </div>
        <div className="marquee fade-x relative min-w-0 flex-1 overflow-hidden">
          <div className="marquee-track" style={{ ["--marquee-duration" as string]: "35s" }}>
            {[...strip, ...strip].map((c, i) => (
              <span
                key={i}
                className={`mx-8 shrink-0 whitespace-nowrap text-ink/70 md:mx-12 ${c.style}`}
              >
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
