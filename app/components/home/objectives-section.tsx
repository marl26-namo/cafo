import { OBJECTIVES } from "@/app/lib/content";
import ButtonLink from "../ui/button-link";
import Container from "../ui/container";

export default function ObjectivesSection() {
  return (
    <section id="objectives" className="scroll-mt-20 bg-mist py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="max-w-md">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">What we work on</h2>
            <p className="mt-5 text-muted">
              We create opportunities, protect children’s rights and empower
              vulnerable families.
            </p>
            <ButtonLink href="/work" className="mt-9">
              Read more
            </ButtonLink>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {OBJECTIVES.slice(0, 4).map((objective) => (
              <li key={objective} className="py-6 text-lg leading-snug sm:text-xl">
                {objective}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
