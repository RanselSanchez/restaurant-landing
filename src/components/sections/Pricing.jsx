import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import PricingCard from "../ui/PricingCard";
import pricing from "../../config/pricing";

export default function Pricing() {
  return (
    <section id="reservas" className="bg-stone-900 py-24 sm:py-28">
      <Container>
        <SectionTitle
          subtitle="Experiencias"
          title="Elige como quieres vivir Casa Brasa"
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2">
          {pricing.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </Container>
    </section>
  );
}
