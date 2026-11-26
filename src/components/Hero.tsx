"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-in]", {
        y: 24,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
      });
      gsap.to("[data-hero-content]", {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-glow]", {
        scale: 1.25,
        opacity: 0.5,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="relative p-2 md:p-3">
      <div className="relative isolate flex h-[calc(100svh-16px)] min-h-[560px] flex-col overflow-hidden rounded-2xl bg-[#140302] md:h-[calc(100svh-24px)]">
        {/* Red glow (placeholder for hero visual) */}
        <div
          data-hero-glow
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 0%, #c42d13 0%, #8a1a0a 32%, #3d0904 62%, #160302 100%)",
          }}
        />
        {/* Fine vertical line texture */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.18] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(0,0,0,0.9) 0 1px, transparent 1px 7px)",
          }}
        />
        {/* Grain */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.12] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
        {/* Vignette */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ background: "radial-gradient(120% 90% at 50% 40%, transparent 50%, rgba(0,0,0,0.65) 100%)" }}
        />

        <div data-hero-content className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          {/* PLACEHOLDER headline + subline */}
          <h1
            data-hero-in
            className="glow font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] tracking-[-0.01em] text-[#fbe9e2]"
          >
            Where every car
            <br />
            <em className="font-normal">finds its crew</em>
          </h1>
          <p data-hero-in className="mt-5 max-w-md text-[clamp(1rem,1.4vw,1.15rem)] text-[#f3d9d0]/85">
            Three workshops. One standard. Placeholder subline.
          </p>
        </div>

        <div className="flex items-end justify-between px-5 pb-5 text-[13px] text-[#f3d9d0]/70 md:px-7 md:pb-6">
          <span className="min-w-[80px] tabular-nums">{clock?.time ?? " "}</span>
          <a href="#about" className="transition-colors hover:text-[#fbe9e2]">
            Scroll to Explore
          </a>
          <span className="min-w-[80px] text-right">NSW, {clock?.zone ?? "AEST"}</span>
        </div>
      </div>
    </section>
  );
}
