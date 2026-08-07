import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

import { Providers } from "./providers";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import Progress from "@/components/Progress";
import { Toaster } from "@/components/ui/toaster";

import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const display = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "WayPoint - Your Smart Travel Planner",
    template: "%s | WayPoint - Your Smart Travel Planner",
  },
  metadataBase: new URL("https://waypoint.vercel.app"),
  description:
    "WayPoint provides intelligent travel suggestions, personalized itineraries, and seamless trip planning.",
  icons: {
    icon: [
      {
        url: "/Waypointlogo.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/Waypointlogo.png",
        sizes: "16x16",
        type: "image/png",
      }
    ],
    apple: [
      {
        url: "/Waypointlogo.png",
        sizes: "180x180",
        type: "image/png",
      }
    ],
    shortcut: ["/Waypointlogo.png"],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${display.variable} font-sans`}>

        <Providers>

          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Progress />
            <Analytics />
            <Toaster />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
