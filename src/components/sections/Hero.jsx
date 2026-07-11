import { ArrowRight, CheckCircle2 } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Container from "../ui/Container";
import DashboardPreview from "../ui/DashboardPreview";
import Stats from "../ui/Stats";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight, fadeUp, staggerContainer } from "../../animations";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=85"
          alt="Mesa servida en Casa Brasa"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-950/72" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-stone-950 to-transparent" />
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] xl:gap-20"
        >
          <motion.div variants={fadeLeft} className="max-w-3xl">
            <Badge>Cocina de fuego y temporada</Badge>

            <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
              Casa Brasa
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-stone-200 sm:text-lg">
              Carnes al carbon, vegetales de temporada, pan de masa madre y cocteles
              hechos para quedarse un rato mas en la mesa.
            </p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button size="lg" className="w-full sm:w-auto">
                Reservar mesa
                <ArrowRight size={20} />
              </Button>

              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Ver menu
              </Button>
            </motion.div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-stone-200 sm:text-base">
              {["Terraza abierta", "Menu de temporada", "Cocteleria de autor"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-amber-300" />
                  {item}
                </span>
              ))}
            </div>

            <div className="my-10 h-px max-w-xl bg-white/15" />

            <motion.div variants={fadeUp}>
              <Stats />
            </motion.div>
          </motion.div>

          <motion.div variants={fadeRight} className="flex justify-center lg:justify-end">
            <DashboardPreview />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
