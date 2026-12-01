import PageFrame from "./page-frame";

export default function AboutUsPage() {
  return (
    <PageFrame
      kicker="Who We Are"
      title="Making a difference in the lives of children."
      description="Children's Aid Foundation (CAFO) is a registered charitable organisation based in Blantyre, Malawi, established in 2017."
    >
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-10">
        <img
          src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1000&q=85"
          alt="Community members working together"
          className="h-72 w-full rounded-3xl object-cover sm:h-[420px]"
        />
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Our commitment</h2>
          <p className="mt-6 leading-8 text-gray-600">
            We support vulnerable children, particularly orphans, children living with HIV and children from disadvantaged families. We work alongside parents, guardians, community leaders and local schools to identify children who need assistance.
          </p>
          <p className="mt-5 leading-8 text-gray-600">
            Our approach is caring and respectful: every child deserves dignity, protection and the opportunity to learn and thrive.
          </p>
          <a
            href="/programs"
            className="mt-8 inline-flex rounded-full bg-[#176B3A] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#12542D]"
          >
            Explore Our Programs →
          </a>
        </div>
      </section>
    </PageFrame>
  );
}
