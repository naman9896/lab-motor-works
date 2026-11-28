"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { markLoaded } from "@/lib/loader";

const MIN_TIME = 3600; // ms the loader stays up, so the fill reads as a slow, steady load

/**
 * Intro loader, after the OrisDental reference: the LAB logo sits faded on the
 * blue gradient and fills with solid white from left to right as the page loads,
 * then the whole panel lifts away to reveal the hero.
 */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Start at the top and hold the page still while loading
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.documentElement.classList.add("is-loading");
    window.__lenis?.stop();

    const progress = { p: 0 };
    const render = () => {
      if (fill.current) fill.current.style.clipPath = `inset(0 ${(1 - progress.p) * 100}% 0 0)`;
    };

    // Ease toward 85% while the page is still loading
    const creep = gsap.to(progress, { p: 0.85, duration: 3.6, ease: "power1.inOut", onUpdate: render });

    const pageReady = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const minTime = new Promise((r) => setTimeout(r, reduce ? 300 : MIN_TIME));

    let cancelled = false;
    const finish = () => {
      document.documentElement.classList.remove("is-loading");
      window.__lenis?.start();
      markLoaded();
      setDone(true);
    };

    Promise.all([pageReady, fontsReady, minTime]).then(() => {
      if (cancelled) return;
      creep.kill();

      if (reduce) {
        gsap.to(el, { opacity: 0, duration: 0.4, onComplete: finish });
        return;
      }

      gsap
        .timeline({ onComplete: finish })
        // complete the fill
        .to(progress, {
          p: 1,
          duration: Math.max(0.7, (1 - progress.p) * 3),
          ease: "power2.inOut",
          onUpdate: render,
        })
        .to({}, { duration: 0.5 })
        // logo drifts up and fades as the panel lifts away like a curtain
        .to("[data-loader-logo]", { y: -40, opacity: 0, duration: 0.8, ease: "power3.in" })
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1.2, ease: "power4.inOut" }, "-=0.4");
    });

    // Safety net: never trap the visitor behind the loader
    const bail = setTimeout(() => !cancelled && finish(), 12000);

    return () => {
      cancelled = true;
      clearTimeout(bail);
      creep.kill();
      document.documentElement.classList.remove("is-loading");
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      data-loader
      role="status"
      aria-label="Loading LAB Motor Group"
      className="fixed inset-0 z-[100] grid place-items-center"
      style={{
        clipPath: "inset(0 0 0% 0)",
        background:
          "radial-gradient(38% 55% at 50% 48%, rgba(120,150,235,0.35) 0%, transparent 70%), linear-gradient(180deg, #3a5bd0 0%, #2f4fbf 45%, #1f3590 100%)",
      }}
    >
      <div data-loader-logo className="relative w-[clamp(220px,34vw,460px)]">
        {/* Faded base */}
        <img
          src="/logos/lab-white.png"
          alt=""
          width={792}
          height={196}
          className="block h-auto w-full opacity-30"
        />
        {/* Solid white fill, revealed left to right */}
        <div ref={fill} className="absolute inset-0" style={{ clipPath: "inset(0 100% 0 0)" }}>
          <img
            src="/logos/lab-white.png"
            alt=""
            width={792}
            height={196}
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
