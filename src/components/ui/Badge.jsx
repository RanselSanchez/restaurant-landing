export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-200">
      {children}
    </span>
  );
}
