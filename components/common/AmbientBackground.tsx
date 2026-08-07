export default function AmbientBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -left-32 h-[36rem] w-[36rem] rounded-full bg-blue-400/40 blur-[120px] dark:bg-blue-600/20" />
      <div className="absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full bg-purple-400/35 blur-[120px] dark:bg-purple-700/20" />
      <div className="absolute bottom-0 left-1/4 h-[30rem] w-[30rem] rounded-full bg-cyan-300/35 blur-[120px] dark:bg-cyan-700/15" />
    </div>
  );
}
