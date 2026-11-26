"use client";

import { useState } from "react";
import { clients, testimonials, companies } from "@/lib/data";

const styles = [
  "font-serif italic text-[19px]",
  "font-sans font-medium text-[18px] tracking-[-0.01em]",
  "font-serif uppercase text-[13px] tracking-[0.12em]",
  "font-mono text-[19px]",
  "font-sans uppercase text-[11px] tracking-[0.4em]",
  "font-sans uppercase text-[12px] tracking-[0.18em] font-medium",
  "font-serif italic text-[19px]",
];

function Arrow({ dir, onClick }: { dir: "l" | "r"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "l" ? "Previous review" : "Next review"}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-panel text-ink/80 transition-colors hover:border-white/35 hover:text-ink"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
        <path
          d={dir === "l" ? "M13 7H1m5-5L1 7l5 5" : "M1 7h12M8 2l5 5-5 5"}
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    </button>
  );
}

export default function Clients() {
  const [idx, setIdx] = useState(0);
  const n = testimonials.length;
  const t = testimonials[idx];
  const co = companies.find((c) => c.id === t.company)!;

  return (
    <section className="bg-bg px-4 py-24 md:px-6">
      {/* Logo grid (PLACEHOLDER names) */}
      <p className="glow text-center text-[15px] leading-relaxed text-ink/90">
        Trusted by locals, fleets
        <br />& insurers across the Hunter
      </p>
      <div className="mx-auto mt-12 grid max-w-[1240px] grid-cols-3 gap-2.5 md:grid-cols-7">
        {Array.from({ length: 21 }, (_, i) => (
          <div
            key={i}
            className={`grid h-[72px] place-items-center rounded-md bg-panel text-ink/75 transition-colors hover:bg-panel-2 hover:text-ink md:h-[86px] ${
              i >= 12 ? "max-md:hidden" : ""
            }`}
          >
            <span className={styles[i % styles.length]}>{clients[(i + Math.floor(i / 7)) % clients.length]}</span>
          </div>
        ))}
      </div>

      {/* Testimonials (PLACEHOLDER) */}
      <div id="reviews" className="mt-36 text-center">
        <h2 className="glow font-serif text-[clamp(2.4rem,4.6vw,3.6rem)] leading-none tracking-[-0.01em]">
          Hear From <em>Our</em> Customers
        </h2>
        <p className="mt-5 text-[15px] text-ink/80">What they say once the keys are back in their hands</p>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1080px] items-center gap-3 md:gap-6">
        <Arrow dir="l" onClick={() => setIdx((idx - 1 + n) % n)} />
        <div
          key={idx}
          className="dot-grid grid flex-1 gap-6 rounded-2xl border border-white/10 bg-panel p-4 md:grid-cols-[300px_1fr] md:p-4"
          style={{ animation: "fadeIn .5s ease" }}
        >
          <div
            className="grid aspect-square place-items-center rounded-lg md:aspect-auto md:h-[340px]"
            style={{ background: `linear-gradient(160deg, ${co.color} 0%, ${co.colorDeep} 100%)` }}
          >
            <span className="font-serif text-[64px] italic" style={{ color: co.ink }}>
              {t.name
                .split(" ")
                .map((p) => p[0])
                .join("")}
            </span>
          </div>
          <div className="flex flex-col p-2 text-left md:p-4">
            <p className="text-[17px] leading-relaxed text-ink/90">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-auto flex items-end justify-between gap-4 pt-10">
              <div>
                <p className="font-medium text-ink">{t.name}</p>
                <p className="mt-1 text-[14px] text-muted">{t.role}</p>
              </div>
              <span className="hidden font-mono text-[18px] uppercase tracking-[0.1em] text-ink/50 sm:block">
                {"★★★★★"}
              </span>
            </div>
          </div>
        </div>
        <Arrow dir="r" onClick={() => setIdx((idx + 1) % n)} />
      </div>

      <div className="mt-6 flex justify-center gap-1.5">
        {testimonials.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show review ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`h-1.5 rounded-full transition-all ${i === idx ? "w-5 bg-ink" : "w-1.5 bg-white/25"}`}
          />
        ))}
      </div>
    </section>
  );
}
