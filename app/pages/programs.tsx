import PageFrame from "./page-frame";

const programs = [
  {
    title: "Food & Nutrition",
    description:
      "Providing nutritious food to vulnerable children to support healthy growth and wellbeing.",
  },
  {
    title: "Education Support",
    description:
      "Providing school uniforms, shoes, exercise books, pens and textbooks to children in need.",
  },
  {
    title: "Health & Protection",
    description:
      "Promoting children's rights, healthcare, protection and safe environments free from abuse and discrimination.",
  },
];

export default function ProgramsPage() {
  return (
    <PageFrame
      kicker="What We Do"
      title="Practical support for children to thrive."
      description="Our programs respond to the everyday needs of children and families, helping young people grow up healthy, protected and ready to learn."
    >
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
        {programs.map((program, index) => (
          <article
            key={program.title}
            className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9"
          >
            <p className="text-sm font-bold tracking-[0.2em] text-[#B83A3A]">
              PROGRAM {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="mt-5 text-2xl font-extrabold text-[#176B3A]">
              {program.title}
            </h2>
            <p className="mt-4 leading-7 text-gray-600">{program.description}</p>
          </article>
        ))}
      </section>
    </PageFrame>
  );
}
