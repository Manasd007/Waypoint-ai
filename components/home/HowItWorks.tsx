import {
  LogIn,
  PencilLine,
  Sparkles,
  SlidersHorizontal,
  Share2,
  Plane,
  type LucideIcon,
} from "lucide-react";

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    icon: LogIn,
    title: "Sign in",
    description: "Create your account in seconds.",
  },
  {
    icon: PencilLine,
    title: "Describe your trip",
    description:
      "Add your destination, dates, companions and the activities you love.",
  },
  {
    icon: Sparkles,
    title: "Generate with AI",
    description:
      "One click builds your itinerary, top places, weather, cuisine and packing list.",
  },
  {
    icon: SlidersHorizontal,
    title: "Refine and track",
    description: "Edit any section and log spending in the expense tracker.",
  },
  {
    icon: Share2,
    title: "Invite and share",
    description: "Plan together with friends, then publish to the community.",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="flex w-full items-center justify-center px-5 py-20 md:py-28"
    >
      <div className="flex w-full max-w-6xl flex-col gap-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-500">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
            From sign in to takeoff
          </h2>
        </div>

        <ol className="relative hidden items-start justify-between md:flex">

          <div className="absolute left-[6%] right-[6%] top-9 -z-0 border-t-2 border-dashed border-blue-500/40" />

          {steps.map((step, index) => (
            <Waypoint key={step.title} step={step} index={index + 1} />
          ))}

          <li className="relative z-10 flex w-40 flex-col items-center text-center">
            <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg shadow-blue-500/30">
              <Plane className="h-8 w-8 -rotate-45 text-white" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold">Takeoff</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Your trip is ready to go.
            </p>
          </li>
        </ol>

        <ol className="relative flex flex-col gap-8 md:hidden">
          <div className="absolute bottom-10 left-7 top-7 -z-0 border-l-2 border-dashed border-blue-500/40" />

          {steps.map((step, index) => (
            <li key={step.title} className="relative z-10 flex items-start gap-4">
              <NodeCircle icon={step.icon} index={index + 1} />
              <div className="pt-1.5">
                <h3 className="font-display text-base font-bold">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}

          <li className="relative z-10 flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg shadow-blue-500/30">
              <Plane className="h-6 w-6 -rotate-45 text-white" />
            </div>
            <h3 className="font-display text-base font-bold">Takeoff</h3>
          </li>
        </ol>
      </div>
    </section>
  );
};

const Waypoint = ({ step, index }: { step: Step; index: number }) => {
  return (
    <li className="relative z-10 flex w-40 flex-col items-center text-center">
      <NodeCircle icon={step.icon} index={index} />
      <h3 className="mt-4 font-display text-base font-bold">{step.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        {step.description}
      </p>
    </li>
  );
};

const NodeCircle = ({ icon: Icon, index }: { icon: LucideIcon; index: number }) => {
  return (
    <div className="relative shrink-0">
      <div className="glass-card flex h-14 w-14 items-center justify-center rounded-full md:h-[4.5rem] md:w-[4.5rem]">
        <Icon className="h-6 w-6 text-blue-500 md:h-7 md:w-7" />
      </div>
      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-xs font-bold text-white shadow-md">
        {index}
      </span>
    </div>
  );
};

export default HowItWorks;
