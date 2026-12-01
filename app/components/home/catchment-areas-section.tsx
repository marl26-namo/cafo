const areas = [
  "Mulanje",
  "Thyolo",
  "Phalombe",
  "Blantyre",
  "Chiradzulu",
  "Zomba",
  "Mwanza",
];

export default function CatchmentAreasSection() {
  return (
    <section className="bg-[#176B3A] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl lg:flex lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-lg">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-green-200">
            Where We Work
          </p>
          <h2 className="mt-4 text-4xl font-extrabold">
            Supporting communities across Malawi.
          </h2>
          <p className="mt-5 leading-8 text-white/75">
            CAFO promotes inclusion and belonging for vulnerable children and
            young people throughout its catchment areas.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:mt-0 lg:min-w-[500px]">
          {areas.map((area) => (
            <div
              key={area}
              className="rounded-xl border border-white/20 bg-white/10 px-5 py-5 text-center text-sm font-semibold transition hover:bg-white hover:text-[#176B3A]"
            >
              {area}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
