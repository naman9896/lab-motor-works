import { works, companies } from "@/lib/data";

const tint: Record<string, string> = Object.fromEntries(
  companies.map((c) => [c.name, c.color]),
);

function Tile({ w, hidden }: { w: (typeof works)[number]; hidden?: boolean }) {
  const color = tint[w.tag] ?? "#d2361c";
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="group relative mr-4 aspect-[9/14] w-[220px] shrink-0 overflow-hidden rounded-md border border-white/5 bg-panel md:w-[300px]"
    >
      {w.src ? (
        <video
          src={w.src}
          poster={w.poster}
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      ) : (
        // PLACEHOLDER until videos are supplied
        <div
          className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
          style={{
            background: `radial-gradient(80% 60% at 50% 30%, ${color}55 0%, transparent 70%), linear-gradient(180deg, #1c1c1c 0%, #0b0b0b 100%)`,
          }}
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <span className="pointer-events-none absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/40 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
          <path d="M3 1.5v11l9.5-5.5z" fill="white" />
        </svg>
      </span>

      <figcaption className="absolute inset-x-0 bottom-0 p-4">
        <span className="block font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color }}>
          {w.tag}
        </span>
        <span className="mt-1 block text-[15px] text-ink">{w.title}</span>
      </figcaption>
    </figure>
  );
}

export default function WorkMarquee() {
  return (
    <section id="work" className="relative overflow-hidden bg-[#0b0b0b] py-24 md:py-28">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-red">Our Work</span>
          {/* PLACEHOLDER heading */}
          <h2 className="glow mt-3 font-serif text-[clamp(2.4rem,4.6vw,3.6rem)] leading-none tracking-[-0.01em]">
            Fresh off the <em className="text-red">hoist</em>.
          </h2>
        </div>
        {/* PLACEHOLDER handle */}
        <a
          href="#"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] text-ink/80 transition-colors hover:border-white/25"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
          </svg>
          @labmotorgroup
        </a>
      </div>

      <div className="marquee mt-12">
        <div className="marquee-track" data-pause style={{ ["--marquee-duration" as string]: "55s" }}>
          {works.map((w, i) => (
            <Tile key={`a${i}`} w={w} />
          ))}
          {works.map((w, i) => (
            <Tile key={`b${i}`} w={w} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
