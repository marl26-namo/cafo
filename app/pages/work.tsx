import ExploreMore from "../components/explore-more";
import Container from "../components/ui/container";
import { DISTRICTS, OBJECTIVES } from "../lib/content";
import PageFrame from "./page-frame";

export default function OurWorkPage() {
  return (
    <PageFrame
      title="Creating opportunities across Malawi"
      description="We protect children’s rights, support families and help vulnerable young people reach education and care."
      image="child"
      imageAlt="A child smiling"
    >
      <section id="objectives" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div className="max-w-md">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">Our objectives</h2>
              <p className="mt-5 text-muted">
                Our work focuses on creating opportunities, protecting
                children’s rights and empowering vulnerable families.
              </p>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {OBJECTIVES.map((objective) => (
                <li key={objective} className="py-6 text-lg leading-snug sm:text-xl">
                  {objective}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="where-we-work" className="scroll-mt-20 bg-mist py-20 sm:py-28">
        <Container>
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">Where we work</h2>
            <p className="mt-5 text-muted">
              We promote inclusion and belonging for vulnerable children and
              young people across our catchment areas.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-4">
            {DISTRICTS.map((district) => (
              <li
                key={district}
                className="border-t border-line py-6 text-2xl font-medium tracking-tight"
              >
                {district}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ExploreMore current="/work" />
    </PageFrame>
  );
}
