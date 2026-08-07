import GeneratePlanButton from "@/components/GeneratePlanButton";

const CTA = () => {
  return (
    <section className="w-full px-5 py-16 md:py-24 lg:px-20">
      <div className="glass-card relative mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-500/10 via-cyan-400/5 to-purple-500/10 px-8 py-16 text-center dark:from-blue-500/15 dark:via-cyan-400/10 dark:to-purple-500/15">

        <div className="pointer-events-none absolute -top-24 left-1/2 -z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-400/30 blur-3xl" />

        <div className="relative flex flex-col items-center gap-6">
          <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Let AI handle the details.
            <br />
            <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent">
              You focus on the adventure.
            </span>
          </h2>
          <p className="max-w-xl text-lg italic text-muted-foreground">
            The best journeys are the ones that surprise you.
          </p>
          <div className="mt-2">
            <GeneratePlanButton />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
