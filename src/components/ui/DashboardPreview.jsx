import { Clock, MapPin, Star, Utensils } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardPreview() {
  const stats = [
    { label: "Horario", value: "6 PM - 12 AM", icon: <Clock className="h-5 w-5 text-amber-300" /> },
    { label: "Especialidad", value: "Brasa lenta", icon: <Utensils className="h-5 w-5 text-rose-300" /> },
    { label: "Calificacion", value: "4.9", icon: <Star className="h-5 w-5 text-yellow-300" /> },
    { label: "Zona", value: "Piantini", icon: <MapPin className="h-5 w-5 text-emerald-300" /> },
  ];

  const cards = [
    { title: "Chef", value: "Ana R.", color: "text-amber-300" },
    { title: "Mesas", value: "32", color: "text-emerald-300" },
    { title: "Platos", value: "28", color: "text-rose-300" },
    { title: "Reviews", value: "5 estrellas", color: "text-yellow-300" },
  ];

  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="w-full max-w-xl rounded-2xl border border-white/15 bg-stone-950/70 p-5 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur-xl sm:p-7 lg:p-8"
    >
      <div className="mb-6 overflow-hidden rounded-xl border border-white/10">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85"
          alt="Plato principal servido a la brasa"
          className="h-52 w-full object-cover sm:h-64"
        />
      </div>

      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">Reserva de hoy</p>
          <h3 className="mt-1 text-xl font-black text-white sm:text-2xl">Mesa junto a la cocina</h3>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-sm text-amber-100">
          <span className="h-2 w-2 rounded-full bg-amber-300" />
          Disponible
        </div>
      </div>

      <div className="space-y-3">
        {stats.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950/45 p-4 transition-colors duration-300 hover:border-amber-300/60"
          >
            <div className="flex items-center gap-3 text-stone-200">
              {item.icon}
              <span>{item.label}</span>
            </div>
            <span className="text-lg font-black text-white">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
        {cards.map((card) => (
          <div key={card.title} className="rounded-xl border border-stone-800 bg-stone-950/35 p-4">
            <p className="text-sm text-stone-400">{card.title}</p>
            <h3 className={`mt-1 text-2xl font-black ${card.color}`}>{card.value}</h3>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
