import { features } from "@/lib/constants";
import { CheckCircle2, Sparkles } from "lucide-react";
import GeneratePlanButton from "@/components/GeneratePlanButton";

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="flex w-full flex-col items-center gap-14 px-5 py-20 md:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-500">
          Pricing
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
          Start free. Pay once when you love it.
        </h2>
        <p className="mt-4 text-muted-foreground">
          No subscriptions, ever. Credits never expire.
        </p>
      </div>

      <div className="flex w-full max-w-4xl flex-col items-stretch gap-6 md:flex-row">
        <PricingCard isFreePlan />
        <PricingCard isFreePlan={false} />
      </div>
    </section>
  );
};

const PricingCard = ({ isFreePlan }: { isFreePlan: boolean }) => {
  const popular = !isFreePlan;
  return (
    <article
      className={`glass-card relative flex flex-1 flex-col justify-between rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${
        popular
          ? "ring-2 ring-blue-500/60 hover:shadow-2xl hover:shadow-blue-500/20"
          : "hover:shadow-xl hover:shadow-blue-500/5"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-1 text-xs font-semibold text-white shadow-lg shadow-blue-500/30">
          <Sparkles className="h-3.5 w-3.5" />
          Most popular
        </span>
      )}

      <div>
        <div className="text-sm font-medium text-muted-foreground">
          {isFreePlan ? "Free Plan" : "Paid Plan"}
        </div>
        <h3 className="mt-1 font-display text-2xl font-extrabold text-blue-500">
          {isFreePlan ? "1 Credit" : "5 Credits"}
        </h3>
        <p className="mt-4 flex items-baseline gap-x-2">
          <span className="text-2xl font-medium text-muted-foreground/60 line-through">
            ₹400
          </span>
          <span className="font-display text-4xl font-bold tracking-tight">
            {isFreePlan ? "₹0" : "₹80"}
          </span>
        </p>

        <ul role="list" className="mt-8 space-y-3 text-sm leading-6">
          {features.map((feature, index) => (
            <li className="flex items-center gap-x-3" key={index}>
              <CheckCircle2 className="h-5 w-5 flex-none text-blue-500" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <GeneratePlanButton />
        <p className="text-xs font-medium text-muted-foreground/80">
          {isFreePlan ? "Free plan" : "One-time payment"}. No subscription.
        </p>
      </div>
    </article>
  );
};

export default Pricing;
