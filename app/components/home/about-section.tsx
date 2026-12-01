import { SITE } from "@/app/lib/site";
import SplitSection from "../split-section";

const facts = [
  { label: "Founded", value: "2017" },
  { label: "Based in", value: SITE.location },
  { label: "Working across", value: "7 districts" },
];

export default function AboutSection() {
  return (
    <SplitSection
      id="about"
      title="Making a difference in the lives of children"
      image="community"
      alt="Community members working together"
      href="/about"
    >
      <p>
        Children’s Aid Foundation (CAFO) is a registered charitable
        organisation based in Blantyre, Malawi. We support vulnerable children,
        particularly orphans, children living with HIV and children from
        disadvantaged families.
      </p>
      <p>
        We work closely with parents, guardians, community leaders and local
        schools to find the children who need help, and we support them in a
        caring and respectful way.
      </p>
      <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6 text-ink">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-muted">{fact.label}</dt>
            <dd className="mt-1 font-semibold leading-snug">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </SplitSection>
  );
}
