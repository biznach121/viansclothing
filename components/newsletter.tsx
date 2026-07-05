"use client";

import { useState } from "react";
import { brand } from "@/lib/brand";

export function Newsletter() {
  const n = brand.newsletter;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="px-4 py-14 sm:px-8 sm:py-20 lg:px-10">
      <div className="border border-border bg-card p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground mb-2">
            {n.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-none m-0 mb-3">
            {n.title}
          </h2>
          <p className="text-muted-foreground leading-relaxed">{n.body}</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={n.placeholder}
            disabled={submitted}
            className="flex-1 border border-border bg-background px-4 py-3 text-sm outline-none transition-shadow focus:border-foreground focus:ring-2 focus:ring-foreground/15 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={submitted}
            className="inline-flex items-center justify-center gap-2 bg-foreground px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-80 disabled:opacity-50"
          >
            {submitted ? n.successLabel : n.submitLabel}
          </button>
        </form>
      </div>
    </section>
  );
}
