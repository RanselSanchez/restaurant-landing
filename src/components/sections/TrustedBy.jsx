import Container from "../ui/Container";

export default function TrustedBy() {
  const highlights = ["Brasa natural", "Pan de masa madre", "Huerto local", "Cocteles de autor", "Terraza"];

  return (
    <section className="border-y border-stone-800/80 bg-stone-950/88 py-12">
      <Container>
        <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.24em] text-stone-500 sm:text-sm">
          Ingredientes y detalles de la casa
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {highlights.map((item) => (
            <span
              key={item}
              className="text-xl font-black text-stone-500 transition-colors duration-300 hover:text-white sm:text-2xl"
            >
              {item}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
