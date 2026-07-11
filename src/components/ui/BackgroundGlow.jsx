export default function BackgroundGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-[-18rem] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-amber-500/15 blur-[150px]" />
      <div className="absolute right-[-12rem] top-1/3 h-[28rem] w-[28rem] rounded-full bg-rose-500/10 blur-[130px]" />
    </div>
  );
}
