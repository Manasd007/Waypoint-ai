"use client";
import { Button } from "@/components/ui/button";
import { SignInButton, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";

const GeneratePlanButton = () => {
  return (
    <>
      <SignedOut>
        <SignInButton mode="modal" forceRedirectUrl="/dashboard">
          <Button
            aria-label="generate plan"
            variant="default"
            className="bg-blue-500 text-white
                 hover:bg-blue-700
                  text-sm
                  font-semibold rounded-3xl"
          >
            Try Now - 1 Free Credits
          </Button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <Button
          aria-label="go to dashboard"
          asChild
          variant="default"
          className="bg-blue-500 text-white
                 hover:bg-blue-700
                  text-sm
                  font-semibold rounded-3xl"
        >
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </SignedIn>
    </>
  );
};

export default GeneratePlanButton;
