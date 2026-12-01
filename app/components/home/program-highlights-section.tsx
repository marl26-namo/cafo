const programs = [
  {
    number: "01",
    title: "Food & Nutrition",
    description:
      "Providing nutritious food to vulnerable children to support healthy growth and wellbeing.",
    color: "#176B3A",
    icon: "♡",
  },
  {
    number: "02",
    title: "Education Support",
    description:
      "Providing school uniforms, shoes, exercise books, pens and textbooks to children in need.",
    color: "#B83A3A",
    icon: "✎",
  },
  {
    number: "03",
    title: "Health & Protection",
    description:
      "Promoting children's rights, healthcare, protection and safe environments free from abuse and discrimination.",
    color: "#263C35",
    icon: "✚",
  },
];

export default function ProgramHighlightsSection() {
  return (
    <section id="programs" className="grid md:grid-cols-3">
      {programs.map((program) => (
        <a
          key={program.number}
          href="#objectives"
          style={{ backgroundColor: program.color }}
          className="group px-8 py-12 text-white transition hover:brightness-110 lg:px-12 lg:py-14"
        >
          <span className="text-4xl font-light opacity-80">{program.icon}</span>
          <p className="mt-7 text-xs font-bold tracking-[0.2em] opacity-60">
            PROGRAM {program.number}
          </p>
          <h3 className="mt-3 text-2xl font-bold">{program.title}</h3>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/80">
            {program.description}
          </p>
          <span className="mt-7 inline-block text-sm font-bold">
            Discover More →
          </span>
        </a>
      ))}
    </section>
  );
}
