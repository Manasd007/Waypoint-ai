import {
  Backpack,
  Clock3,
  CloudDrizzle,
  DollarSign,
  MapPin,
  Navigation,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
  className?: string;
  accent: string;
};

const features: Feature[] = [
  {
    icon: Navigation,
    title: "Day-by-day itinerary",
    desc: "Morning, afternoon and evening plans for every day, tuned to your dates, companions and the vibe you want.",
    className: "md:col-span-2",
    accent: "text-blue-500",
  },
  {
    icon: MapPin,
    title: "Top places, mapped",
    desc: "Must-see spots pinned with real coordinates on an interactive map.",
    accent: "text-rose-500",
  },
  {
    icon: CloudDrizzle,
    title: "Live weather",
    desc: "See the forecast for your dates and pack accordingly.",
    accent: "text-cyan-500",
  },
  {
    icon: Utensils,
    title: "Local cuisine",
    desc: "The dishes and spots where locals actually eat.",
    accent: "text-amber-500",
  },
  {
    icon: Backpack,
    title: "Smart packing list",
    desc: "A checklist matched to your destination, season and plans.",
    accent: "text-emerald-500",
  },
  {
    icon: Clock3,
    title: "Best time to visit",
    desc: "Know the ideal window before you book.",
    accent: "text-violet-500",
  },
  {
    icon: DollarSign,
    title: "Expense tracker",
    desc: "Log spending, watch the metrics and stay on budget.",
    accent: "text-green-500",
  },
  {
    icon: Users,
    title: "Plan together",
    desc: "Invite friends and family, manage access, and build the trip as a group.",
    accent: "text-fuchsia-500",
  },
];

const Features = () => {
  return (
    <section className="w-full px-5 py-20 md:py-28 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-500">
            Everything in one plan
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
            A whole trip, thought through
          </h2>
          <p className="mt-4 text-muted-foreground">
            One prompt generates every part of your journey. No more juggling
            ten tabs and a spreadsheet.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, desc, className, accent }) => (
            <article
              key={title}
              className={`glass-card group flex flex-col gap-4 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5 ${className ?? ""}`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground/5 transition-colors group-hover:bg-foreground/10">
                <Icon className={`h-6 w-6 ${accent}`} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
