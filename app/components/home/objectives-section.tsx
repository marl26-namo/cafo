const objectives = [
  "Providing livelihood support to children living with HIV/AIDS.",
  "Advocating, lobbying and promoting children's rights.",
  "Supporting children born and growing up in prison cells, refugee camps and on the streets of Malawi.",
  "Promoting early childhood education (ECD).",
  "Assisting young mothers to return to school and remain in education.",
  "Empowering poverty-stricken families to support their children's education and care.",
  "Raising awareness about social media dangers, substance and drug abuse, sexual exploitation and child trafficking.",
];

export default function ObjectivesSection() {
  return (
    <section id="objectives" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
          What We Stand For
        </p>
        <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
          Our Objectives
        </h2>
        <p className="mt-5 leading-8 text-gray-500">
          Our work focuses on creating opportunities, protecting children&apos;s
          rights and empowering vulnerable families.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {objectives.map((objective, index) => (
          <div
            key={objective}
            className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-6 transition hover:border-green-200 hover:shadow-lg"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-sm font-extrabold text-[#176B3A]">
              {String(index + 1).padStart(2, "0")}
            </div>
            <p className="text-sm leading-7 text-gray-700">{objective}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
