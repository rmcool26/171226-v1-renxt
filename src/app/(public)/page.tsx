import type { Metadata } from "next";
import { HomeHero } from "@/components/home-hero";
import { HomepageContent } from "@/components/homepage-content";

export const metadata: Metadata = {
  title: "Renxt | Property Marketplace",
  description:
    "Explore property listings reviewed for publication by Renxt. Understand the property information, legal interest, costs and documents before deciding what to do next.",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{
    __review?: string;
    __state?: string;
    __theme?: string;
    __viewport?: string;
  }>;
}) {
  const params = await searchParams;
  const allowedStates = ["ideal", "loading", "empty", "error"] as const;
  const selectedState = allowedStates.includes(
    params.__state as (typeof allowedStates)[number],
  )
    ? (params.__state as (typeof allowedStates)[number])
    : "ideal";
  const selectedTheme = params.__theme === "dark" ? "dark" : "light";
  const selectedViewport = params.__viewport === "mobile" ? "mobile" : "desktop";
  const reviewMode = params.__review === "1";

  return (
    <>
      <HomeHero state={selectedState} theme={selectedTheme} viewport={selectedViewport} reviewMode={reviewMode} />
      <HomepageContent />
    </>
  );
}
