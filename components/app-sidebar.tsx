"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next-nprogress-bar";
import { FiltersType, NavMain } from "@/components/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setOpenMobile } = useSidebar();

  const getCurrentFilters = React.useCallback((): FiltersType => {
    return {
      companionId: searchParams.get("companionId") || "",

      location: searchParams.get("location") || "",
    };
  }, [searchParams]);

  const handleFilterChange = (newFilters: FiltersType) => {
    const updatedSearchParams = new URLSearchParams(searchParams.toString());

    updatedSearchParams.delete("pageNumber");

    if (newFilters.companionId) {
      updatedSearchParams.set("companionId", newFilters.companionId);
    } else {
      updatedSearchParams.delete("companionId");
    }

    if (newFilters.location) {
      updatedSearchParams.set("location", newFilters.location);
    } else {
      updatedSearchParams.delete("location");
    }

    const newUrl = `${window.location.pathname}?${updatedSearchParams.toString()}`;
    setOpenMobile(false);

    router.push(newUrl);
  };

  const currentFilters = getCurrentFilters();

  return (
    <Sidebar {...props}>
      <SidebarContent>
        <NavMain
          initialFilters={currentFilters}
          onFilterChange={handleFilterChange}
        />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
