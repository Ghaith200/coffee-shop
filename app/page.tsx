import type { Metadata } from "next";
import HomePageContent from "./components/HomePageContent";

export const metadata: Metadata = {
  title: "Caffino — Specialty Coffee, Roastery & Artisan Bakery",
  description:
    "Small-batch single-origin espresso, slow-steeped cold brew, and warm viennoiserie baked every morning at Caffino.",
};

export default function HomePage() {
  return <HomePageContent />;
}
