"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { companies } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
        gsap.from(row.querySelectorAll("[data-fade]"), {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: row, start: "top 80%" },
        });
        const media = row.querySelector("[data-media] > div");
        if (media)
          gsap.fromTo(
            media,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={root} className="relative bg-bg px-6 pb-24 pt-28 md:pt-36">
      <div className="text-center">
        <h2 className="glow font-serif text-[clamp(2.4rem,4.6vw,3.6rem)] leading-none tracking-[-0.01em]">
          <em>With</em> Our Services
        </h2>
        {/* PLACEHOLDER */}
        <p className="mt-5 text-[15px] text-ink/80">
          Everything your car needs, across three specialist workshops
        </p>
      </div>

      <div className="mx-auto mt-20 max-w-[1240px]">
        {companies.map((c, i) => (
          <article
            key={c.id}
            data-row
            className="grid gap-8 border-b border-line py-14 first:pt-0 md:grid-cols-[1fr_1fr_1.15fr] md:gap-10"
          >
            <div data-fade>
              <span className="text-[15px] text-ink/60">(0{i + 1})</span>
              <h3 className="glow mt-1.5 text-[clamp(1.6rem,2.3vw,1.95rem)] leading-tight tracking-[-0.01em]">
                {c.name}
              </h3>
              <p className="mt-3 max-w-[300px] text-[14px] leading-relaxed text-muted">{c.tagline}</p>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-3 rounded-full border border-white/15 py-2 pl-4 pr-2 text-[14px] text-ink/90 transition-colors hover:border-white/35"
              >
                Visit website
                <span
                  className="grid h-7 w-7 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5"
                  style={{ background: c.color, color: c.ink }}
                >
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
              </a>
            </div>

            <ul data-fade className="space-y-2 pt-1 text-[16px] text-ink/90 md:pt-8">
              {c.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            {/* PLACEHOLDER image panel: replace with a workshop photo per company */}
            <div
              data-fade
              data-media
              className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#0d0d0d] ring-1 ring-white/10"
            >
              <div
                className="absolute -inset-y-[8%] inset-x-0 grid place-items-center"
                style={{
                  background: `radial-gradient(70% 90% at 50% 120%, ${c.color}66 0%, transparent 65%), radial-gradient(60% 60% at 85% 0%, ${c.color}22 0%, transparent 70%)`,
                }}
              >
                <img
                  src={c.logo}
                  alt=""
                  className="h-auto max-h-[60%] w-auto max-w-[70%] object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
