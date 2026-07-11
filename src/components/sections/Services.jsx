import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import ServiceCard from "../ui/ServiceCard";
import services from "../../config/services";

export default function Services() {
  return (
    <section id="menu" className="border-t border-stone-900 bg-stone-950 py-24 sm:py-28">
      <Container>
        <SectionTitle
          subtitle="Nuestro Menu"
          title="Fuego, producto fresco y sabores con caracter"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
