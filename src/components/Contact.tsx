"use client";

import { useState } from "react";
import { companies, stats } from "@/lib/data";

const topics = [...companies.map((c) => ({ id: c.id, label: c.short, color: c.color })), { id: "unsure", label: "Not sure", color: "#8b94a6" }];

export default function Contact() {
  const [topic, setTopic] = useState("unsure");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // TODO: connect to an email service / API route. Form data:
    // Object.fromEntries(new FormData(e.currentTarget))
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  }

  return (
    <section id="contact" className="bg-bg px-4 py-28 md:px-6">
      <div className="text-center">
        <h2 className="font-sans text-[clamp(2.4rem,4.6vw,3.6rem)] leading-none tracking-[-0.025em]">
          Get In Touch
        </h2>
        <p className="mt-5 text-[15px] text-ink/80">Tell us what you need. We&apos;ll point you to the right team.</p>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1240px] items-start gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* Enquiry form */}
        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-px rounded-[22px]"
            style={{
              background:
                "linear-gradient(160deg, rgba(50,101,226,0.5), rgba(226,231,240,0.9) 35%, rgba(226,231,240,0.9) 70%, rgba(50,101,226,0.25))",
            }}
          />
          <div className="dot-grid relative overflow-hidden rounded-[21px] bg-panel p-6 shadow-[0_30px_60px_-30px_rgba(16,44,131,0.3)] md:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-20 blur-3xl"
              style={{ background: "#3265e2" }}
            />

            {status === "sent" ? (
              <div className="relative flex min-h-[520px] flex-col items-center justify-center text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-blue/90 shadow-[0_0_40px_rgba(50,101,226,0.45)]">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden>
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </div>
                <h3 className="mt-6 font-sans text-[32px]">
                  Thanks, we&apos;ve got it.
                </h3>
                <p className="mt-3 max-w-xs text-[15px] text-muted">
                  Someone from the team will be in touch within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 text-[14px] text-ink/70 underline underline-offset-4 hover:text-ink"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="relative space-y-6">
                <fieldset>
                  <legend className="mb-3 text-[13px] text-muted">What can we help with?</legend>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((t) => {
                      const active = topic === t.id;
                      return (
                        <label
                          key={t.id}
                          className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition-all ${
                            active
                              ? "border-blue/50 bg-white text-ink shadow-[0_4px_14px_-6px_rgba(50,101,226,0.4)]"
                              : "border-line bg-white/60 text-ink/65 hover:border-blue/30 hover:text-ink"
                          }`}
                        >
                          <input
                            type="radio"
                            name="topic"
                            value={t.id}
                            checked={active}
                            onChange={() => setTopic(t.id)}
                            className="sr-only"
                          />
                          <span
                            className="h-2 w-2 rounded-full transition-transform"
                            style={{
                              background: t.color,
                              transform: active ? "scale(1.3)" : "scale(1)",
                              boxShadow: active ? `0 0 10px ${t.color}` : "none",
                            }}
                          />
                          {t.label}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-[13px] text-muted">Full name</span>
                    <input name="name" required autoComplete="name" placeholder="Jane Citizen" className="field" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13px] text-muted">Phone</span>
                    <input name="phone" type="tel" required autoComplete="tel" placeholder="04xx xxx xxx" className="field" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13px] text-muted">Email</span>
                    <input name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="field" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13px] text-muted">Vehicle (make & model)</span>
                    <input name="vehicle" placeholder="e.g. Toyota Hilux 2019" className="field" />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-[13px] text-muted">How can we help?</span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us a little about the job, the car or what you're looking for."
                    className="field resize-none"
                  />
                </label>

                <div className="flex flex-col-reverse items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-[12px] text-dim">We reply within one business day.</p>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary !px-5 !py-3 disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Send enquiry"}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Stats (PLACEHOLDER numbers) */}
        <div className="lg:pt-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`grid grid-cols-[120px_1fr] gap-6 py-8 sm:grid-cols-[140px_1fr] ${
                i < stats.length - 1 ? "border-b border-line" : ""
              } ${i === 0 ? "pt-0" : ""}`}
            >
              <span className="font-sans text-[clamp(2.4rem,4vw,3.2rem)] leading-none tracking-[-0.02em]">
                {s.value}
              </span>
              <div>
                <h3 className="text-[19px]">{s.label}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
