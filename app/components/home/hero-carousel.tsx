"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import ButtonLink from "../ui/button-link";
import Container from "../ui/container";
import type { HeroSlide } from "@/app/lib/db/content";

const AUTOPLAY_INTERVAL_MS = 5000;

export default function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const slide = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (slides.length < 2 || !autoPlay || isHovered || prefersReducedMotion) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % slides.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [activeIndex, autoPlay, isHovered, prefersReducedMotion, slides.length]);

  if (!slide) return null;

  function showPrevious() {
    setActiveIndex(index => (index - 1 + slides.length) % slides.length);
  }
  function showNext() {
    setActiveIndex(index => (index + 1) % slides.length);
  }

  return <section
    id="home"
    aria-roledescription="carousel"
    aria-label="Featured stories"
    className="on-dark relative flex min-h-svh items-end overflow-hidden bg-ink text-white"
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
    onFocusCapture={() => setAutoPlay(false)}
    style={{
      backgroundImage: `linear-gradient(to top,rgba(0,0,0,.82),rgba(0,0,0,.32) 55%,rgba(0,0,0,.42)),url("${slide.image}")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <Container className="relative w-full pb-20 pt-40 sm:pb-28">
      <div aria-live={autoPlay && !isHovered && !prefersReducedMotion ? "off" : "polite"} aria-atomic="true" key={slide.id}>
        <h1 className="rise max-w-4xl text-5xl sm:text-6xl lg:text-7xl" style={{ "--d": "100ms" } as CSSProperties}>{slide.title}</h1>
        <p className="rise mt-7 max-w-xl text-lg text-white/90 sm:text-xl" style={{ "--d": "250ms" } as CSSProperties}>{slide.description}</p>
        <div className="rise mt-10 flex flex-wrap gap-4" style={{ "--d": "400ms" } as CSSProperties}>
          <ButtonLink href="/work" variant="light">{slide.primaryLabel}</ButtonLink>
          <ButtonLink href="/contact" variant="ghost-light" arrow={false}>{slide.secondaryLabel}</ButtonLink>
        </div>
      </div>

      {slides.length > 1 && <div className="mt-10 flex flex-wrap items-center gap-3" aria-label="Featured story controls">
        <button type="button" onClick={() => setAutoPlay(enabled => !enabled)} aria-label={autoPlay ? "Pause automatic slide rotation" : "Start automatic slide rotation"} className="rounded-full border border-white/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-ink">
          {autoPlay ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={showPrevious} aria-label="Previous featured story" className="rounded-full border border-white/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-ink">
          Previous
        </button>
        <div className="flex items-center gap-2" aria-label={`Story ${activeIndex + 1} of ${slides.length}`}>
          {slides.map((item, index) => <button
            type="button"
            key={item.id}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show story ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`size-3 rounded-full border border-white transition ${index === activeIndex ? "bg-white" : "bg-transparent hover:bg-white/50"}`}
          />)}
        </div>
        <button type="button" onClick={showNext} aria-label="Next featured story" className="rounded-full border border-white/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-ink">
          Next
        </button>
      </div>}
    </Container>
  </section>;
}
