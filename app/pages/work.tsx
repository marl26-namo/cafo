import PageFrame from "./page-frame";

const objectives = [
  "Providing livelihood support to children living with HIV/AIDS.",
  "Advocating, lobbying and promoting children's rights.",
  "Supporting children growing up in prison cells, refugee camps and on the streets of Malawi.",
  "Promoting early childhood education and helping young mothers return to school.",
  "Empowering families to support their children's education and care.",
  "Raising awareness about social media dangers, substance abuse, exploitation and child trafficking.",
];

const areas = [
  "Mulanje",
  "Thyolo",
  "Phalombe",
  "Blantyre",
  "Chiradzulu",
  "Zomba",
  "Mwanza",
];

export default function OurWorkPage() {
  return (
    <PageFrame
      kicker="Where We Work"
      title="Creating opportunities across Malawi."
      description="We focus on protecting children's rights, supporting families and helping vulnerable young people access education and care."
    >
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Our objectives</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {objectives.map((objective, index) => (
            <div
              key={objective}
              className="flex gap-4 rounded-2xl border border-gray-100 p-5 sm:gap-5 sm:p-6"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-sm font-extrabold text-[#176B3A]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-7 text-gray-700">{objective}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#176B3A] px-4 py-14 text-white sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Our catchment areas</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {areas.map((area) => (
              <p
                key={area}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-4 text-center text-sm font-semibold"
              >
                {area}
              </p>
            ))}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
