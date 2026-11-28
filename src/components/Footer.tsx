"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { companies } from "@/lib/data";
import PixelField from "./PixelField";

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
    title: "Contact",
    links: [
      { label: "(02) 0000 0000", href: "tel:+61200000000" },
      { label: "hello@labmotorgroup.com.au", href: "mailto:hello@labmotorgroup.com.au" },
      { label: "Hunter Valley, NSW", href: "#contact" },
      { label: "Open Mon–Sat, 8am–5pm", href: "#contact" },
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-foot-in]", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      // Giant wordmark rises into place as the page bottoms out
      gsap.fromTo(
        "[data-wordmark]",
        { yPercent: 35 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={root}
      className="relative isolate overflow-hidden text-white"
      style={{ background: "linear-gradient(180deg, #3263e0 0%, #2857d0 30%, #1e46b6 62%, #102c83 100%)" }}
    >
      {/* Square-dot grid that swells away from the cursor */}
      <PixelField mode="cursor" baseAlpha={0.2} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      <div className="mx-auto max-w-[1400px] px-6 pt-20 md:px-12 md:pt-24">
        {/* PLACEHOLDER headline */}
        <h2
          data-foot-in
          className="max-w-[760px] font-sans text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] tracking-[-0.03em]"
        >
          Let&apos;s get you
          <br />
          back on the road.
        </h2>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 md:mt-24 md:grid-cols-4 md:gap-8">
          {columns.map((col) => (
            <div key={col.title} data-foot-in>
              <h3 className="text-[14px] font-semibold">{col.title}</h3>
              <ul className="mt-5 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...("external" in l && l.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="break-words text-[15px] text-white/85 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div data-foot-in>
            <h3 className="text-[14px] font-semibold">Follow Us</h3>
            <ul className="mt-5 space-y-3.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="inline-flex items-center gap-2.5 text-[15px] text-white/85 transition-colors hover:text-white"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d={s.path} />
                    </svg>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-16 flex flex-col items-start gap-4 text-[13px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} LAB Motor Group. All rights reserved.</span>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-white">
            Back to top
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M7 13V1M2 6l5-5 5 5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
        </div>
      </div>

      {/* Giant wordmark (text, sized to span the footer width) */}
      <div aria-hidden className="mt-10 select-none overflow-hidden px-3 md:mt-14 md:px-6">
        <p
          data-wordmark
          className="translate-y-[10%] whitespace-nowrap text-center font-sans text-[12.6vw] font-bold leading-[0.8] tracking-[-0.06em] text-white"
        >
          LAB Motor Group
        </p>
      </div>
    </footer>
  );
}
