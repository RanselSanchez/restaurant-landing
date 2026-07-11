import Container from "../ui/Container";
import Button from "../ui/Button";
import site from "../../config/site";
import useScroll from "../../hooks/useScroll";

export default function Navbar() {
  const scrolled = useScroll();

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-stone-800/80 bg-stone-950/88 shadow-lg shadow-black/30 backdrop-blur-xl"
          : "bg-stone-950/35 backdrop-blur-sm"
      }`}
    >
      <Container>
        <nav className="flex h-20 items-center justify-between gap-4">
          <a href="#inicio" className="shrink-0 text-xl font-black tracking-tight sm:text-2xl">
            <span className="text-white">Casa</span>
            <span className="text-amber-300">Brasa</span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {site.navigation.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm font-semibold text-stone-300 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <Button size="sm" className="hidden sm:inline-flex">
            Reservar
          </Button>
        </nav>
      </Container>
    </header>
  );
}
