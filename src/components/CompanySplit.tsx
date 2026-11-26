"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { companies } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const R = 18; // corner radius

// Shared "single image" painted across all three fronts before the split.
// Each front paints the same 3-card-wide composition as CSS backgrounds, offset by
// its index (cqw = 1% of one card's width). Backgrounds can't leak out of a face the
// way child elements do under 3D transforms.
// PLACEHOLDER: replace the logo/gradients with a photo, e.g.
//   `url(/img/hero.jpg) ${-i * 100}cqw 0 / 300cqw 100% no-repeat`
function frontArt(i: number): React.CSSProperties {
  const x = `${-i * 100}cqw`;
  return {
    background: [
      `url(/logos/lab-white.png) calc(${81 - i * 100}cqw) 50% / 138cqw auto no-repeat`,
      `repeating-linear-gradient(180deg, rgba(0,0,0,0) 0 22px, rgba(0,0,0,0.09) 22px 23px) 0 100% / 100% 55% no-repeat`,
      `radial-gradient(70% 90% at 50% 110%, #2a0603 0%, transparent 60%) ${x} 0 / 300cqw 100% no-repeat`,
      `linear-gradient(180deg, #e3361a 0%, #c02a12 38%, #7a1608 72%, #2b0603 100%)`,
    ].join(", "),
  };
}

export default function CompanySplit() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
      const inners = gsap.utils.toArray<HTMLElement>("[data-inner]", root.current);
      const fronts = gsap.utils.toArray<HTMLElement>("[data-front]", root.current);
      const gap = () => Math.min(window.innerWidth * 0.045, 64);

      const clip = (a: number, b: number) => `inset(0px round ${a}px ${b}px ${b}px ${a}px)`;
      gsap.set(fronts[0], { clipPath: clip(R, 0) });
      gsap.set(fronts[1], { clipPath: clip(0, 0) });
      gsap.set(fronts[2], { clipPath: clip(0, R) });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=260%",
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo("[data-split-title]", { opacity: 0.25 }, { opacity: 1, duration: 0.3 }, 0)
        // 1. split apart
        .to(fronts, { clipPath: clip(R, R), duration: 0.35 }, 0.1)
        .to(cards[0], { x: () => -gap(), rotateY: 28, duration: 0.5 }, 0.1)
        .to(cards[1], { rotateY: -6, rotateZ: 1, duration: 0.5 }, 0.1)
        .to(cards[2], { x: () => gap(), rotateY: -4, duration: 0.5 }, 0.1)
        // 2. flip to reveal each company + settle into a fan
        .to(inners, { rotateY: 180, duration: 0.7, stagger: 0.12 }, 0.65)
        .to(cards[0], { rotateY: 0, rotateZ: -10, y: 26, x: () => -gap() * 0.6, duration: 0.7 }, 0.65)
        .to(cards[1], { rotateY: 0, rotateZ: 0, y: 0, duration: 0.7 }, 0.77)
        .to(cards[2], { rotateY: 0, rotateZ: 9, y: 18, x: () => gap() * 0.6, duration: 0.7 }, 0.89)
        .to({}, { duration: 0.35 }); // hold
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="companies"
      ref={root}
      className="dot-grid relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-24 md:py-0"
    >
      {/* PLACEHOLDER heading */}
      <h2
        data-split-title
        className="glow mb-12 text-center font-serif text-[clamp(2rem,3.6vw,2.9rem)] tracking-[-0.01em] text-ink md:mb-14"
      >
        <em>Where</em> are you headed today?
      </h2>

      <div
        className="flex w-full max-w-[460px] flex-col gap-6 md:w-[min(1000px,90vw)] md:max-w-none md:flex-row md:gap-0"
        style={{ perspective: 1600 }}
      >
        {companies.map((c, i) => (
          <div
            key={c.id}
            data-card
            className="preserve-3d relative h-[440px] [container-type:inline-size] md:h-[min(460px,58vh)] md:flex-1"
          >
            <div
              data-inner
              className="preserve-3d relative h-full w-full max-md:[transform:rotateY(180deg)]"
            >
              {/* Front: slice of the shared image */}
              <div
                data-front
                className="backface-hidden absolute inset-0 max-md:hidden"
                style={frontArt(i)}
              />

              {/* Back: company card */}
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="backface-hidden group absolute inset-0 flex flex-col overflow-hidden rounded-[18px] p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] md:p-7"
                style={{
                  transform: "rotateY(180deg)",
                  color: c.ink,
                  background: `linear-gradient(165deg, ${c.color} 0%, ${c.colorDeep} 100%)`,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.25), 0 30px 60px -20px rgba(0,0,0,0.8)`,
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(115deg, #fff 0 1px, transparent 1px 6px)",
                  }}
                />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
                    0{i + 1} / {c.short}
                  </span>
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full border transition-transform duration-300 group-hover:rotate-[-45deg]"
                    style={{ borderColor: "currentColor", opacity: 0.8 }}
                    aria-hidden
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </div>

                <div className="relative mt-6 grid h-[140px] place-items-center rounded-xl bg-black/45 px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ring-1 ring-white/10">
                  <img
                    src={c.logo}
                    alt={`${c.name} logo`}
                    className="max-h-[110px] w-auto max-w-full object-contain"
                  />
                </div>

                <div className="relative mt-auto">
                  <h3 className="text-[26px] leading-[1.1] tracking-[-0.01em]">{c.name}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed opacity-80">{c.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium underline decoration-current/40 underline-offset-4">
                    Visit website
                  </span>
                </div>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
