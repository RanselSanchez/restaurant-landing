export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-stone-800/80 bg-stone-900/70 p-7 shadow-xl shadow-black/30 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/70 ${className}`}
    >
      {children}
    </div>
  );
}
