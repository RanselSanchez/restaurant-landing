import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import process from "../../config/process";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function Process() {
  return (
    <section id="experiencia" className="bg-stone-950 py-24 sm:py-28">
      <Container>
        <SectionTitle
          subtitle="La Experiencia"
          title="Una noche pensada desde la reserva hasta la sobremesa"
        />

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <div key={step.id} className="group relative">
              <div className="h-full rounded-2xl border border-stone-800 bg-stone-900/65 p-7 shadow-lg shadow-black/20 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/60">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-300/10 text-2xl font-black text-amber-300">
                  {step.number}
                </div>

                <h3 className="text-xl font-black text-white">{step.title}</h3>
                <p className="mt-4 leading-7 text-stone-400">{step.description}</p>
              </div>

              {index < process.length - 1 && (
                <>
                  <div className="absolute -right-5 top-1/2 hidden -translate-y-1/2 text-amber-300 lg:flex">
                    <ArrowRight size={24} />
                  </div>
                  <div className="flex justify-center py-5 text-amber-300 lg:hidden">
                    <ArrowDown size={24} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
