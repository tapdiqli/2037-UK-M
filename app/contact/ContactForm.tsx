"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="glass glow-line rounded-3xl p-8 text-center">
        <h2 className="text-xl font-extrabold text-frost">Message received</h2>
        <p className="mt-2 text-sm text-[color:var(--color-haze)]">
          Thanks for getting in touch — we&apos;ll reply as soon as we can.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="glass rounded-3xl p-6 md:p-8"
    >
      <div className="grid gap-4">
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-frost">Your name</span>
          <input
            required
            className="rounded-xl border border-[color:var(--color-glass-line)] bg-[rgba(6,9,18,0.5)] px-4 py-3 text-frost outline-none focus:border-sky-400"
            placeholder="James Wright"
          />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-frost">Email</span>
          <input
            type="email"
            required
            className="rounded-xl border border-[color:var(--color-glass-line)] bg-[rgba(6,9,18,0.5)] px-4 py-3 text-frost outline-none focus:border-sky-400"
            placeholder="you@example.com"
          />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-frost">Message</span>
          <textarea
            required
            rows={5}
            className="rounded-xl border border-[color:var(--color-glass-line)] bg-[rgba(6,9,18,0.5)] px-4 py-3 text-frost outline-none focus:border-sky-400"
            placeholder="How can we help?"
          />
        </label>
        <button
          type="submit"
          className="mt-1 rounded-2xl bg-gradient-to-r from-sky-400 to-lime-400 px-6 py-3 text-sm font-extrabold text-void-950 transition hover:scale-[1.02]"
        >
          Send message
        </button>
      </div>
    </form>
  );
}
