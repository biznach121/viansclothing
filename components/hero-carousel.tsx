"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { brand } from "@/lib/brand";

const IMAGE_SLIDE_MS = 6800;

const HERO_MEDIA = [
  {
    type: "video",
    src: "https://res.cloudinary.com/dcc5ggnkc/video/upload/v1783250596/uijbtzpbbw0lgx9l9weo.mp4",
    label: "Vian’s Clothing motion campaign",
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1783251751/vtpyvlhym7emaymcncdj.jpg",
    label: "Vian’s Clothing editorial campaign one",
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1783251748/jvlmx8bbwye1vjkafhes.jpg",
    label: "Vian’s Clothing editorial campaign two",
  },
] as const;

/**
 * Types `text` out character by character. Restarts whenever `text` changes
 * (i.e. on every slide change). Respects `prefers-reduced-motion` by showing
 * the full line instantly.
 */
function useTypewriter(text: string, speed = 55) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLength(text.length);
      return;
    }
    setLength(0);
    const timer = window.setInterval(() => {
      setLength((current) => {
        if (current >= text.length) {
          window.clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, speed);
    return () => window.clearInterval(timer);
  }, [text, speed]);

  return { typed: text.slice(0, length), done: length >= text.length };
}

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const advance = useCallback(() => {
    setActive((current) => (current + 1) % HERO_MEDIA.length);
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    // Image slides advance on a timer; the video slide advances only when the
    // clip finishes (see onEnded on the <video>).
    if (HERO_MEDIA[active].type !== "video") {
      video?.pause();
      const timer = window.setTimeout(advance, IMAGE_SLIDE_MS);
      return () => window.clearTimeout(timer);
    }

    if (!video) return;
    video.currentTime = 0;
    let fallback: number | undefined;
    video.play().catch(() => {
      // Autoplay blocked — don't stall the carousel on a frozen frame.
      fallback = window.setTimeout(advance, IMAGE_SLIDE_MS);
    });
    return () => window.clearTimeout(fallback);
  }, [active, advance]);

  const taglines = brand.hero.slideTaglines ?? [];
  const tagline = taglines[active % Math.max(taglines.length, 1)] ?? "";
  const { typed, done } = useTypewriter(tagline);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-black text-white">
      {HERO_MEDIA.map((item, index) => (
        <div
          key={item.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            active === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={active !== index}
        >
          {item.type === "video" ? (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src={item.src}
              muted
              playsInline
              preload="metadata"
              onEnded={advance}
              onError={() => {
                if (active === index) advance();
              }}
            />
          ) : (
            <img
              className="h-full w-full object-cover"
              src={item.src}
              alt={item.label}
              fetchPriority="high"
            />
          )}
        </div>
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.42),rgba(0,0,0,.18)_38%,rgba(0,0,0,.72))]" />
      <div className="absolute inset-0 opacity-25 mix-blend-soft-light [background-image:linear-gradient(90deg,rgba(255,255,255,.18)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:25vw_100%,100%_25vh]" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-10 sm:px-10 sm:pb-14 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
          <div>
            {/* Per-slide tagline, typed out on each slide change. min-h keeps
                the title from jumping while the line types. */}
            <p className="mb-5 min-h-[1.2em] text-[12px] uppercase tracking-[0.34em] text-gold sm:text-[13px]">
              <span className="sr-only">{tagline}</span>
              <span aria-hidden>
                {typed}
                <span
                  className={`ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-gold ${
                    done ? "opacity-0" : "animate-pulse"
                  }`}
                />
              </span>
            </p>
            <h1 className="max-w-5xl font-display text-[clamp(3.25rem,11vw,10rem)] leading-[0.82] tracking-normal">
              {brand.hero.title}
            </h1>
          </div>
          <div className="max-w-md lg:pb-3">
            <p className="mb-6 text-sm leading-6 text-white/82 sm:text-base">
              {brand.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex min-h-11 items-center bg-primary px-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-white hover:text-black"
              >
                {brand.hero.primaryCtaLabel}
              </Link>
              {brand.hero.secondaryCtaLabel && brand.hero.secondaryCtaHref && (
                <Link
                  href={brand.hero.secondaryCtaHref}
                  className="inline-flex min-h-11 items-center border border-white/70 px-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-white hover:text-black"
                >
                  {brand.hero.secondaryCtaLabel}
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2">
          {HERO_MEDIA.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Show hero slide ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-px transition-all ${
                active === index ? "w-16 bg-white" : "w-8 bg-white/35 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
