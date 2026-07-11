import { Beef, Leaf, Martini } from "lucide-react";
import Card from "./Card";

const icons = {
  grill: Beef,
  leaf: Leaf,
  glass: Martini,
};

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon];

  return (
    <Card className="group h-full">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-300/10 text-amber-300 ring-1 ring-amber-300/20">
        {Icon && <Icon size={28} />}
      </div>

      <h3 className="text-2xl font-black text-white">{service.title}</h3>

      <p className="mt-4 leading-7 text-stone-400">{service.description}</p>
    </Card>
  );
}
