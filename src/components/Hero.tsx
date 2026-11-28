"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PixelField from "./PixelField";
import { onLoaded } from "@/lib/loader";

gsap.registerPlugin(ScrollTrigger);

function useSydneyClock() {
  const [now, setNow] = useState<{ time: string; zone: string } | null>(null);
  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      const time = d.toLocaleTimeString("en-AU", {
        timeZone: "Australia/Sydney",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      // AEST in winter, AEDT during daylight saving
      const zone =
        new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Sydney", timeZoneName: "short" })
          .formatToParts(d)
          .find((p) => p.type === "timeZoneName")?.value ?? "AEST";
      return { time: time.toUpperCase(), zone };
    };
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 15_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const clock = useSydneyClock();

  useEffect(() => {
    let stopWaiting = () => {};
    const ctx = gsap.context(() => {
      // Intro plays once the page loader has lifted away
      const intro = gsap.from("[data-hero-in]", {
        y: 24,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
        paused: true,
      });
      stopWaiting = onLoaded(() => intro.play());
      gsap.to("[data-hero-content]", {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-glow]", {
        scale: 1.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => {
      stopWaiting();
      ctx.revert();
    };
  }, []);

  return (
    <section id="top" ref={root} className="relative p-2 md:p-3">
      <div className="relative isolate flex h-[calc(100svh-16px)] min-h-[560px] flex-col overflow-hidden rounded-2xl bg-blue md:h-[calc(100svh-24px)]">
        {/* White at the top fading into blue, as in the reference */}
        <div
          data-hero-glow
          aria-hidden
          className="absolute inset-0 -z-20"
          style={{
            background:
              "linear-gradient(180deg, #f8fafe 0%, #dfe8fc 12%, #b1cafa 24%, #6d94ef 46%, #4271e6 66%, #3265e2 100%)",
          }}
        />
        {/* Square-dot grid that swells away from the cursor */}
        <PixelField mode="cursor" fadeTop baseAlpha={0.2} className="absolute inset-0 -z-10 h-full w-full" />

        <div
          data-hero-content
          className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end gap-10 px-6 pb-10 md:flex-row md:items-end md:justify-between md:px-12 md:pb-14"
        >
          {/* PLACEHOLDER headline + subline */}
          <div className="max-w-[640px]">
            <h1
              data-hero-in
              className="font-sans text-[clamp(2.6rem,6vw,5rem)] leading-[1.02] tracking-[-0.03em] text-white"
            >
              Where every car
              <br />
              finds its crew
            </h1>
            <p data-hero-in className="mt-6 max-w-sm text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-white/90">
              Three workshops. One standard. Placeholder subline.
            </p>
          </div>

          <a
            data-hero-in
            href="#contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-blue shadow-[0_10px_30px_-10px_rgba(16,44,131,0.6)] transition-transform hover:-translate-y-0.5"
          >
            Book a service
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </a>
        </div>

        <div className="flex items-end justify-between border-t border-white/15 px-5 py-4 text-[13px] text-white/75 md:px-7">
          <span className="min-w-[80px] tabular-nums">{clock?.time ?? " "}</span>
          <a href="#about" className="transition-colors hover:text-white">
            Scroll to Explore
          </a>
          <span className="min-w-[80px] text-right">NSW, {clock?.zone ?? "AEST"}</span>
        </div>
      </div>
    </section>
  );
}
