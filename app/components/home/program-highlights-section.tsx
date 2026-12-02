import Image from "next/image";
import Link from "next/link";
import { PROGRAMS } from "@/app/lib/content";
import { IMAGES } from "@/app/lib/images";
import ButtonLink from "../ui/button-link";
import Container from "../ui/container";

export default function ProgramHighlightsSection() {
  return (
    <section id="programs" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">Our programs</h2>
            <p className="mt-5 text-muted">
              Practical support that meets the everyday needs of children and
              the families who care for them.
            </p>
          </div>
          <ButtonLink href="/programs">All programs</ButtonLink>
        </div>

        <div className="mt-14 grid items-stretch gap-12 md:grid-cols-3 md:gap-8 lg:gap-10">
          {PROGRAMS.map((program) => (
            <article key={program.slug} className="flex h-full flex-col">
              <Link
                href={`/programs#${program.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[4/5] overflow-hidden rounded-md bg-mist"
              >
                <Image
                  src={IMAGES[program.image]}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className={`object-cover ${program.position}`}
                />
              </Link>
              <h3 className="mt-6 text-2xl">{program.title}</h3>
              <p className="mt-3 flex-1 text-muted">{program.summary}</p>
              <ButtonLink
                href={`/programs#${program.slug}`}
                className="mt-auto self-start pt-6"
              >
                Read more
              </ButtonLink>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
