"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { cn } from "@/lib/utils";

import { CalendarIcon, Plus } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { expenseCategories } from "@/lib/constants";
import { Doc } from "@/convex/_generated/dataModel";
import UserDropdown from "@/components/expenseTracker/UserDropdown";
import currencies from "@/lib/currencies.json";

const formSchema = z.object({
  purpose: z.string().min(2).max(50),
  category: z.union([
    z.literal("commute"),
    z.literal("food"),
    z.literal("shopping"),
    z.literal("gifts"),
    z.literal("accomodations"),
    z.literal("others"),
  ]),
  amount: z.coerce.number(),
  date: z.date(),
  userId: z.string(),
});

export default function ExpenseSheet({
  planId,
  data,
  edit,
  preferredCurrency,
}: {
  planId: string;
  edit?: boolean;
  data?: Doc<"expenses">;
  preferredCurrency: string;
}) {
  const [open, setOpen] = useState(false);
  const { user } = useUser();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      purpose: data?.purpose ?? "",
      amount: data?.amount ?? 0,
      category: data?.category ?? "others",
      userId: data?.userId ?? "",
      date: data?.date ? new Date(data.date) : new Date(),
    }
  });
  useEffect(() => {
    if (!edit || !data) return;
    form.setValue("purpose", data.purpose);
    form.setValue("amount", data.amount);
    form.setValue("category", data.category);
    form.setValue("userId", data.userId);
    form.setValue("date", new Date(data.date));
  }, [edit, data, form]);
  const addExpense = useMutation(api.expenses.createExpense);
  const updateExpense = useMutation(api.expenses.updateExpense);
  const currency = preferredCurrency
    ? currencies.find((c) => c.cc.includes(preferredCurrency))?.symbol
    : "₹";
  if (edit && !data) return null;

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!user || !user.id) return;
    form.reset();
    setOpen(false);
    if (edit) {
      await updateExpense({
        id: data?._id!,
        amount: values.amount,
        category: values.category,
        purpose: values.purpose,
        date: values.date.toISOString(),
        userId: values.userId,
      });
    } else {
      await addExpense({
        planId: planId,
        userId: values.userId,
        amount: values.amount,
        category: values.category,
        purpose: values.purpose,
        date: values.date.toISOString(),
      });
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {edit ? (
          <span className="cursor-pointer font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400">
            {data?.purpose}
          </span>
        ) : (
          <Button
            size="sm"
            className="gap-1.5 bg-blue-600 text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Add Expense
          </Button>
        )}
      </SheetTrigger>
      <SheetContent className="flex flex-col gap-0 p-0">
        <SheetHeader className="border-b border-border px-6 py-5 text-left">
          <SheetTitle className="text-xl">
            {edit ? "Edit Expense" : "Add Expense"}
          </SheetTitle>
          <SheetDescription>
            Track what you spend during the trip so you can settle up easily at
            the end.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <Form {...form}>
            <form
              id="expense-form"
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-5"
            >
              <FormField
                control={form.control}
                name="purpose"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>For</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Dinner at the beach shack"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Who Spent</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a User" />
                        </SelectTrigger>
                        <SelectContent>
                          <UserDropdown planId={planId} />
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {expenseCategories.map((category) => (
                            <SelectItem value={category.key} key={category.key}>
                              <div className="flex gap-2 items-center">
                                {category.icon}
                                <span>{category.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                          {currency}
                        </span>
                        <Input
                          type="number"
                          placeholder="0"
                          className="pl-8"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>On</FormLabel>
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0 z-50 bg-background"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                          />
                        </PopoverContent>
                      </Popover>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <div className="border-t border-border px-6 py-4">
          <Button
            type="submit"
            form="expense-form"
            className={cn("w-full text-white hover:text-white", {
              "bg-teal-600 hover:bg-teal-700": edit,
              "bg-blue-600 hover:bg-blue-700": !edit,
            })}
          >
            {edit ? "Update Expense" : "Add Expense"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
