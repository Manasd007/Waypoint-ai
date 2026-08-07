'use client';
import PlanCard from "@/components/dashboard/PlanCard";
import { api } from "@/convex/_generated/api";
import { usePaginatedQuery } from "convex/react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { LoadingPlans } from "@/components/LoadingPlans";

export default function PublicPlans() {

  const { results, status } = usePaginatedQuery(
    api.communityPlans.paginatedPublishedPlans,
    {},
    { initialNumItems: 8 }
  );

  const isLoading = status === "LoadingFirstPage";
  const plans = results ?? [];

  return (
    <section
      id="public-plans"
      className="w-full px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-500">
            Community
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
            Trips loved by fellow travellers
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real plans, published by real people. Steal an itinerary or get
            inspired for your own.
          </p>
        </div>

        <div className="mt-14 flex flex-col items-center gap-10">
          {isLoading ? (
            <LoadingPlans />
          ) : plans.length > 0 ? (
            <>
              <div className="grid w-full grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {plans.map((plan) => (
                  <PlanCard
                    key={plan._id}
                    plan={{ ...plan, isSharedPlan: false }}
                    isPublic
                  />
                ))}
              </div>
              <Link
                href="/community-plans"
                className="glass inline-flex items-center gap-1 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-105"
              >
                <span>View all community plans</span>
                <ChevronRight className="size-4" />
              </Link>
            </>
          ) : (
            <p className="max-w-md text-center text-muted-foreground">
              No community trips have been shared yet. Be the first to plan a
              trip and publish it for others to explore.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
