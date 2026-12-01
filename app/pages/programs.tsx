import ExploreMore from "../components/explore-more";
import SplitSection from "../components/split-section";
import { PROGRAMS } from "../lib/content";
import PageFrame from "./page-frame";

export default function ProgramsPage() {
  return (
    <PageFrame
      title="Practical support for children to thrive"
      description="Our programs respond to the everyday needs of children and families, so young people can grow up healthy, protected and ready to learn."
      image="school"
      imageAlt="Children in a classroom"
    >
      {PROGRAMS.map((program, index) => (
        <SplitSection
          key={program.slug}
          id={program.slug}
          title={program.title}
          image={program.image}
          alt={program.title}
          imagePosition={program.position}
          reverse={index % 2 === 1}
          tone={index % 2 === 0 ? "white" : "mist"}
          href="/contact"
          cta="Support this program"
        >
          <p>{program.summary}</p>
          <ul className="divide-y divide-line border-y border-line text-ink">
            {program.details.map((detail) => (
              <li key={detail} className="py-3">
                {detail}
              </li>
            ))}
          </ul>
        </SplitSection>
      ))}
      <ExploreMore current="/programs" />
    </PageFrame>
  );
}
