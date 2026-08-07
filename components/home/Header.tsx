"use client";

import { AuthLoading, Authenticated, Unauthenticated } from "convex/react";
import { SignInButton, UserButton } from "@clerk/nextjs";

import { Loading } from "@/components/shared/Loading";
import { ThemeDropdown } from "@/components/ThemeDropdown";
import Logo from "@/components/common/Logo";
import MenuItems from "@/components/home/MenuItems";
import MobileMenu from "@/components/home/MobileMenu";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 md:px-6 md:pt-4">
      <div className="glass-card mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl px-3 py-2 md:px-5 md:py-2.5">
        <Logo />

        <div className="flex flex-1 md:hidden">
          <MobileMenu />
        </div>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-medium">
            <MenuItems />
          </ul>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2 md:gap-3">
          <ThemeDropdown />
          <AuthLoading>
            <Loading />
          </AuthLoading>
          <Unauthenticated>
            <SignInButton mode="modal" forceRedirectUrl="/dashboard">
              <Button className="rounded-full bg-blue-600 px-5 font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700">
                Sign in
              </Button>
            </SignInButton>
          </Unauthenticated>
          <Authenticated>
            <Button
              asChild
              variant="ghost"
              className="hidden rounded-full font-medium sm:inline-flex"
            >
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <UserButton afterSignOutUrl="/" />
          </Authenticated>
        </div>
      </div>
    </header>
  );
};

export default Header;
