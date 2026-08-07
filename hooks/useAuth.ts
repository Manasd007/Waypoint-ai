import { usePathname } from "next/navigation";
import { useRouter } from "next-nprogress-bar";
import { useAuth as useClerkAuth, useClerk } from "@clerk/nextjs";
import { useConvexAuth } from "convex/react";

const DASHBOARD_URL = "/dashboard";

const useAuth = () => {
  const { isAuthenticated: isConvexAuthenticated, isLoading: isConvexLoading } =
    useConvexAuth();
  const { isSignedIn, isLoaded: isClerkLoaded, userId } = useClerkAuth();
  const clerk = useClerk();
  const pathname = usePathname();
  const router = useRouter();

  const isCurrentPathDashboard = pathname === DASHBOARD_URL;
  const isCurrentPathHome = pathname === "/";
  const isLoading = isConvexLoading || !isClerkLoaded;
  const isAuthenticated = Boolean(
    isSignedIn || isConvexAuthenticated || userId || clerk.user
  );

  const openSignInPopupOrDirect = () => {
    if (!clerk.loaded) return;

    const hasClerkSession = Boolean(
      clerk.user || clerk.session || isSignedIn || userId
    );

    if (hasClerkSession) {
      router.push(DASHBOARD_URL);
      return;
    }

    clerk.openSignIn({
      afterSignInUrl: DASHBOARD_URL,
      forceRedirectUrl: DASHBOARD_URL,
    });
  };

  return {
    isCurrentPathDashboard,
    isCurrentPathHome,
    openSignInPopupOrDirect,
    isAuthenticated,
    isLoading,
  };
};

export default useAuth;
