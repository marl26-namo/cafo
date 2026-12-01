import type { CSSProperties } from "react";
import Image from "next/image";
import { IMAGES } from "@/app/lib/images";
import ButtonLink from "../ui/button-link";
import Container from "../ui/container";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="on-dark relative flex min-h-svh items-end overflow-hidden bg-ink text-white"
    >
      <Image
        src={IMAGES.hero}
        alt="Children learning and playing together"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/45" />

      <Container className="relative pb-20 pt-40 sm:pb-28">
        <h1
          className="rise max-w-4xl text-5xl sm:text-6xl lg:text-7xl"
          style={{ "--d": "100ms" } as CSSProperties}
        >
          Every child deserves a better future.
        </h1>
        <p
          className="rise mt-7 max-w-xl text-lg text-white/90 sm:text-xl"
          style={{ "--d": "250ms" } as CSSProperties}
        >
          In Malawi, we help vulnerable children eat well, stay healthy, go to
          school and grow up with dignity and love.
        </p>
        <div
          className="rise mt-10 flex flex-wrap gap-4"
          style={{ "--d": "400ms" } as CSSProperties}
        >
          <ButtonLink href="/work" variant="light">
            Our work
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost-light" arrow={false}>
            Support us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
