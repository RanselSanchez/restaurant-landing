import { CheckCircle2 } from "lucide-react";

export default function FeatureList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 text-stone-300">
          <CheckCircle2
            size={18}
            className="text-amber-300"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
