export default function MissionSection() {
  return (
    <section className="bg-[#F8F7F3] px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
            Our Mission
          </p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
            Every child deserves dignity, care and opportunity.
          </h2>
          <p className="mt-7 text-lg leading-9 text-gray-600">
            To give every child an opportunity to eat well, stay healthy, access
            education and grow up with dignity and love.
          </p>
          <div className="mt-9 h-1.5 w-24 rounded-full bg-[#176B3A]" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=85"
              alt="Child enjoying childhood"
              className="h-64 w-full object-cover"
            />
          </div>
          <div className="mt-12 overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=85"
              alt="Children receiving education"
              className="h-64 w-full object-cover"
            />
          </div>
          <div className="col-span-2 rounded-3xl bg-[#176B3A] p-7 text-white">
            <p className="text-sm font-medium uppercase tracking-widest text-green-200">
              Our Belief
            </p>
            <h3 className="mt-3 text-2xl font-bold">
              No child should be left behind.
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
