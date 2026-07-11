export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-amber-300 text-stone-950 shadow-amber-500/20 hover:bg-amber-200",
    secondary: "bg-stone-800 text-white hover:bg-stone-700",
    outline:
      "border border-stone-600 bg-stone-950/30 text-white hover:border-amber-300 hover:bg-amber-300/10",
  };

  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-base",
    lg: "h-14 px-7 text-base sm:text-lg",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
