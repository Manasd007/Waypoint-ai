import GeneratePlanButton from "@/components/GeneratePlanButton";
import TravelHero from "@/components/home/TravelHero";
import Link from "next/link";

const Banner = () => {
  return (
    <section className="w-full px-5 pb-16 pt-10 md:pt-16 lg:px-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">

        <div className="flex animate-fade-in-up flex-col items-start">
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            From{" "}
            <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent">
              Idea
            </span>
            <br />
            to{" "}
            <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent">
              Itinerary
            </span>
            .
            <br />
            Instantly.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Tell us the vibe. WayPoint maps the markets, finds the food, reads
            the weather, and plots every single day. You just show up.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <GeneratePlanButton />
            <Link
              href="#public-plans"
              className="text-sm font-semibold text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Explore community trips →
            </Link>
          </div>
        </div>

        <figure className="relative hidden animate-fade-in items-center justify-center lg:flex">
          <div className="absolute inset-10 -z-10 rounded-full bg-gradient-to-tr from-blue-400/30 via-cyan-300/20 to-purple-400/30 blur-3xl" />
          <div className="h-[560px] w-full">
            <TravelHero />
          </div>
        </figure>
      </div>
    </section>
  );
};

export default Banner;
