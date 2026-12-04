import ExploreMore from "../components/explore-more";
import MissionSection from "../components/home/mission-section";
import SplitSection from "../components/split-section";
import Container from "../components/ui/container";
import { getContent } from "../lib/db/content";
import PageFrame from "./page-frame";

const partners = [
  {
    title: "Parents and guardians",
    text: "They know their children best and help us find those who need support.",
  },
  {
    title: "Community leaders",
    text: "They connect us with families and help us reach children in need.",
  },
  {
    title: "Local schools",
    text: "They help us identify children and keep them learning.",
  },
];

export default async function AboutUsPage() {
  const [about, programs] = await Promise.all([
    getContent("about"),
    getContent("programs"),
  ]);
  const featuredProgram = programs[0];

  return (
    <PageFrame
      title="Making a difference in the lives of children"
      description="A registered charitable organisation in Blantyre, Malawi, supporting vulnerable children since 2017."
      image={about.image || "community"}
      imageAlt="Community members working together"
    >
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <p className="max-w-4xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl lg:text-4xl">
            Children’s Aid Foundation (CAFO) is a registered charitable
            organisation based in Blantyre, Malawi, established in 2017.
          </p>
        </Container>
      </section>

      <SplitSection
        tone="mist"
        title="The children we support"
        image={featuredProgram?.image || "school"}
        alt={featuredProgram ? `${featuredProgram.title} program` : "Children receiving education"}
        href="/programs"
        cta="Our programs"
      >
        <p>
          We are committed to supporting vulnerable children, particularly
          orphans, children living with HIV and children from disadvantaged
          families.
        </p>
        <p>
          Our approach is caring and respectful. Every child deserves dignity,
          protection and the opportunity to learn and thrive.
        </p>
      </SplitSection>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">How we work</h2>
            <p className="mt-5 text-muted">
              We work closely with the people around each child to identify who
              needs assistance and to support them well.
            </p>
          </div>
          <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
            {partners.map((partner) => (
              <div key={partner.title}>
                <h3 className="text-xl">{partner.title}</h3>
                <p className="mt-3 text-muted">{partner.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <MissionSection />
      <ExploreMore current="/about" />
    </PageFrame>
  );
}
