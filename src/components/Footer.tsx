"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { companies, navLinks } from "@/lib/data";
import LabLogo from "./LabLogo";

gsap.registerPlugin(ScrollTrigger);

// PLACEHOLDER footer content
const columns = [
  {
    title: "Our Companies",
    links: companies.map((c) => ({ label: c.name, href: c.url, external: true })),
  },
  {
    title: "Services",
    links: [
      { label: "Servicing & repairs", href: "#services" },
      { label: "Smash repairs", href: "#services" },
      { label: "Spray painting", href: "#services" },
      { label: "Used cars", href: "#services" },
      { label: "Car finance", href: "#services" },
    ],
  },
  {
    title: "Explore",
    links: navLinks.map((l) => ({ label: l.label, href: l.href })),
  },
  {
    title: "Contact",
    links: [
      { label: "(02) 0000 0000", href: "tel:+61200000000" },
      { label: "hello@labmotorgroup.com.au", href: "mailto:hello@labmotorgroup.com.au" },
      { label: "Hunter Valley, NSW", href: "#contact" },
    ],
  },
];

const socials = [
  {
    label: "Facebook",
    href: "#",
    path: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9H16l.5-4h-3V8.9c0-.6.4-.9 1-.9Z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2ZM17.2 5.7a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM16.5 2h-9A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2Zm3.8 14.5a3.8 3.8 0 0 1-3.8 3.8h-9a3.8 3.8 0 0 1-3.8-3.8v-9a3.8 3.8 0 0 1 3.8-3.8h9a3.8 3.8 0 0 1 3.8 3.8v9Z",
  },
  {
    label: "Google Maps",
    href: "#",
    path: "M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z",
  },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Only play the car video while it's on screen
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let flashed = false;

      // Double flash when the visitor reaches the bottom
      const flash = gsap
        .timeline({ paused: true })
        .to("[data-video]", { filter: "brightness(2.2) saturate(1.3)", duration: 0.07 })
        .to("[data-glow]", { opacity: 1, duration: 0.07 }, "<")
        .to("[data-video]", { filter: "brightness(1) saturate(1)", duration: 0.2 })
        .to("[data-glow]", { opacity: 0.15, duration: 0.2 }, "<")
        .to("[data-video]", { filter: "brightness(2.6) saturate(1.3)", duration: 0.07 }, "+=0.08")
        .to("[data-glow]", { opacity: 1, duration: 0.07 }, "<")
        .to("[data-video]", { filter: "brightness(1.15) saturate(1.1)", duration: 1, ease: "power2.out" })
        .to("[data-glow]", { opacity: 0.45, duration: 1.4, ease: "power2.out" }, "<");

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              if (self.progress > 0.94 && !flashed) {
                flashed = true;
                flash.restart();
              } else if (self.progress < 0.6 && flashed) {
                flashed = false;
                flash.pause(0);
              }
            },
          },
        })
        // The car "drives" toward the viewer
        .fromTo("[data-video]", { scale: 0.7, yPercent: -6 }, { scale: 1.08, yPercent: 0, ease: "power1.in" })
        .fromTo("[data-cta]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35 }, 0.5);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-bg text-ink">
      {/* Background: car video */}
      <video
        ref={video}
        data-video
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/car-lights-poster.jpg"
        aria-hidden
        className="absolute inset-x-0 top-0 -z-30 h-[76%] w-full origin-[50%_55%] object-cover object-[50%_45%]"
        style={{
          maskImage: "radial-gradient(ellipse 75% 80% at 50% 50%, #000 55%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 80% at 50% 50%, #000 55%, transparent 100%)",
        }}
      >
        <source src="/video/car-lights.webm" type="video/webm" />
        <source src="/video/car-lights.mp4" type="video/mp4" />
      </video>

      {/* Red flash glow */}
      <div
        data-glow
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 opacity-0 mix-blend-screen"
        style={{
          background:
            "radial-gradient(26% 24% at 28% 44%, rgba(255,50,20,0.55), transparent 70%), radial-gradient(26% 24% at 72% 44%, rgba(255,50,20,0.55), transparent 70%), radial-gradient(80% 65% at 50% 45%, rgba(150,14,4,0.5), transparent 75%)",
        }}
      />

      {/* Overlay: blends into the page above and keeps the columns readable */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, #050505 0%, rgba(5,5,5,0.45) 18%, rgba(5,5,5,0.1) 38%, rgba(5,5,5,0.05) 58%, rgba(5,5,5,0.85) 74%, #050505 88%)",
        }}
      />
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />

      {/* CTA (PLACEHOLDER copy) */}
      <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col border-x border-white/[0.06]">
        <div data-cta className="px-6 pb-16 pt-[12vh] text-center">
          <p className="text-[15px] text-ink/70">Ready when you are</p>
          <h2 className="glow mt-3 font-serif text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.01em]">
            Let&apos;s get you <em>back on the road</em>
          </h2>
          <a href="#contact" className="btn-light mt-7">
            Get In Touch
          </a>
        </div>
      </div>

      {/* Full-width rule + columns */}
      <div className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1240px] border-x border-white/[0.06] px-6 md:px-12">
          <div className="grid gap-12 pb-10 pt-12 md:grid-cols-[1.3fr_repeat(4,1fr)] md:gap-8">
            <div className="flex flex-col justify-between gap-10">
              <a href="#top" aria-label="Back to top">
                <LabLogo className="h-7 w-auto" />
              </a>
              <ul className="flex items-center gap-5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} aria-label={s.label} className="text-ink/55 transition-colors hover:text-red">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="glow text-[14px] font-medium text-ink">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...("external" in l && l.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="break-words text-[14px] text-muted transition-colors hover:text-ink"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom row */}
          <div className="flex flex-col items-start gap-5 border-t border-white/[0.06] pb-8 pt-6 text-[13px] text-dim sm:flex-row sm:items-center sm:justify-between">
            {/* PLACEHOLDER hours */}
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-ink/75">
              <span className="h-1.5 w-1.5 rounded-full bg-red shadow-[0_0_8px_rgba(210,54,28,0.9)]" />
              Open Mon–Sat · 8am–5pm
            </span>
            <span>© {new Date().getFullYear()} LAB Motor Group. All rights reserved.</span>
            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[12px] text-ink/75 transition-colors hover:border-white/25 hover:text-ink"
            >
              Back to top
              <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M7 13V1M2 6l5-5 5 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
