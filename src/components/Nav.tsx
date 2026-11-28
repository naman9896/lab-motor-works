"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";
import LabLogo from "./LabLogo";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
      <nav
        className={`pointer-events-auto relative w-full transition-all duration-500 ease-out ${
          scrolled
            ? "max-w-[780px] rounded-full border border-line bg-white/85 shadow-[0_10px_40px_-12px_rgba(16,44,131,0.25)] backdrop-blur-md"
            : "max-w-[1400px] rounded-t-xl border border-transparent bg-transparent"
        }`}
      >
        <div className="flex h-[58px] items-center justify-between px-5 md:px-6">
          <a href="#top" aria-label="LAB Motor Group home" className="shrink-0">
            <LabLogo className="h-[22px] w-auto" />
          </a>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[15px] text-ink/75 transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href="#contact" className="btn-primary">
              <span className="dot" />
              Get In Touch
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-px w-4 bg-ink transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-4 bg-ink transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>

        {open && (
          <ul className="flex flex-col gap-1 mt-2 rounded-2xl border border-line bg-white px-5 py-4 shadow-[0_10px_40px_-12px_rgba(16,44,131,0.25)] md:hidden">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-ink/80"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
