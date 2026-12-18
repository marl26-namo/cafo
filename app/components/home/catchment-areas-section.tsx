import { getContent } from "@/app/lib/db/content";
import ButtonLink from "../ui/button-link";
import Container from "../ui/container";

export default async function CatchmentAreasSection() {
  const work = await getContent("work");
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <div className="max-w-xl">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">
            Supporting communities across Malawi
          </h2>
          <p className="mt-5 text-muted">
            We promote inclusion and belonging for vulnerable children and young
            people in seven districts.
          </p>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
          {work.districts.map((district) => (
            <li key={district}>{district}</li>
          ))}
        </ul>

        <ButtonLink href="/work#where-we-work" className="mt-12">
          Read more
        </ButtonLink>
      </Container>
    </section>
  );
}
