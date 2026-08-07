"use client";
import { Card } from "@/components/ui/card";
import { Doc } from "@/convex/_generated/dataModel";
import { ReactNode, useMemo } from "react";
import { expenseCategories } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Layers, TrendingUp, Wallet } from "lucide-react";

const ExpenseMetrics = ({
  expenses,
  preferredCurrency,
}: {
  preferredCurrency: string;
  expenses: (Doc<"expenses"> & { whoSpent: string })[];
}) => {
  const totalExpenses = useMemo(
    () => expenses?.reduce((total, expense) => total + expense.amount, 0) ?? 0,
    [expenses]
  );

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: preferredCurrency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }),
    [preferredCurrency]
  );

  if (!expenses || expenses.length === 0) return null;

  const highestExpense = expenses.reduce((prev, curr) =>
    prev.amount > curr.amount ? prev : curr
  );

  const categoryTotals: { [key in Doc<"expenses">["category"]]: number } = {
    food: 0,
    commute: 0,
    shopping: 0,
    gifts: 0,
    accomodations: 0,
    others: 0,
  };

  for (const expense of expenses) {
    categoryTotals[expense.category] += expense.amount;
  }

  type CategoryKey = keyof typeof categoryTotals;

  const topCategory = (Object.keys(categoryTotals) as CategoryKey[]).reduce(
    (a, b) => (categoryTotals[a] > categoryTotals[b] ? a : b)
  );

  const categoryMeta = (key: string) =>
    expenseCategories.find((c) => c.key === key);

  return (
    <div className="grid gap-4 pt-4 md:grid-cols-2 lg:grid-cols-3">
      <MetricCard
        icon={<Wallet className="h-5 w-5" />}
        accent="text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
        title="Total Expense"
        value={formatter.format(totalExpenses)}
        subtext={`${expenses.length} expense${expenses.length > 1 ? "s" : ""} recorded`}
      />
      <MetricCard
        icon={<Layers className="h-5 w-5" />}
        accent="text-purple-600 dark:text-purple-400 bg-purple-500/10"
        title="Most Spent Category"
        value={formatter.format(categoryTotals[topCategory])}
        subtext={
          <span className="flex items-center gap-1.5 capitalize">
            {categoryMeta(topCategory)?.icon}
            {topCategory}
          </span>
        }
      />
      <MetricCard
        icon={<TrendingUp className="h-5 w-5" />}
        accent="text-rose-600 dark:text-rose-400 bg-rose-500/10"
        title="Highest Single Expense"
        value={formatter.format(highestExpense.amount)}
        subtext={
          <span className="flex items-center gap-1.5 capitalize">
            {categoryMeta(highestExpense.category)?.icon}
            {highestExpense.purpose}
          </span>
        }
      />
    </div>
  );
};

const MetricCard = ({
  icon,
  accent,
  title,
  value,
  subtext,
}: {
  icon: ReactNode;
  accent: string;
  title: string;
  value: string;
  subtext: string | ReactNode;
}) => {
  return (
    <Card className="flex items-start gap-4 p-5">
      <div
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
          accent
        )}
      >
        {icon}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {title}
        </p>
        <p className="truncate text-2xl font-bold tracking-tight">{value}</p>
        <div className="truncate text-xs text-muted-foreground">{subtext}</div>
      </div>
    </Card>
  );
};

MetricCard.displayName = "MetricCard";

export default ExpenseMetrics;
