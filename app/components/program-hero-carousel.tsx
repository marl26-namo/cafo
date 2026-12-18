"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Container from "./ui/container";
import { IMAGES, type ImageKey } from "../lib/images";

type ProgramSlide = { slug: string; title: string; summary: string; image: string };

const AUTOPLAY_INTERVAL_MS = 5000;

function resolveImage(image: string) {
  return image in IMAGES ? IMAGES[image as ImageKey] : image;
}

export default function ProgramHeroCarousel({ programs }: { programs: ProgramSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const program = programs[activeIndex] ?? programs[0];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (programs.length < 2 || isHovered || isFocused || prefersReducedMotion) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % programs.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [activeIndex, isFocused, isHovered, prefersReducedMotion, programs.length]);

  if (!program) {
    return (
      <section className="on-dark relative flex min-h-[26rem] items-end overflow-hidden bg-ink text-white sm:min-h-[32rem]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/40" />
        <Container className="relative pb-12 pt-32 sm:pb-16">
          <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl">Practical support for children to thrive</h1>
          <p className="mt-5 max-w-xl text-lg text-white/90">Our programs respond to the everyday needs of children and families, so young people can grow up healthy, protected and ready to learn.</p>
        </Container>
      </section>
    );
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Our programs"
      className="on-dark relative flex min-h-[26rem] items-end overflow-hidden bg-ink text-white sm:min-h-[32rem]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={event => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      <Image
        key={program.slug}
        src={resolveImage(program.image)}
        alt={program.title}
        fill
        priority
        sizes="100vw"
        unoptimized
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/40" />
      <Container className="relative pb-12 pt-32 sm:pb-16">
        <div aria-live={!isHovered && !isFocused && !prefersReducedMotion ? "off" : "polite"} aria-atomic="true">
          <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{program.title}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/90">{program.summary}</p>
        </div>
        {programs.length > 1 && (
          <div className="mt-7 flex flex-wrap items-center gap-3" aria-label="Program carousel controls">
            <div className="flex items-center gap-2" aria-label={`Program ${activeIndex + 1} of ${programs.length}`}>
              {programs.map((item, index) => (
                <button
                  type="button"
                  key={item.slug}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${item.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={`size-3 rounded-full border border-white transition ${index === activeIndex ? "bg-white" : "bg-transparent hover:bg-white/50"}`}
                />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
