import Container from "../ui/container";

export default function MissionSection() {
  return (
    <section className="bg-mist py-24 sm:py-32">
      <Container>
        <h2 className="sr-only">Our mission</h2>
        <p className="max-w-4xl text-3xl font-medium leading-snug tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.2]">
          Our mission is to give every child the opportunity to eat well, stay
          healthy, access education and grow up with dignity and love.
        </p>
      </Container>
    </section>
  );
}
