import type { Metadata } from "next";
import HomePageContent from "./components/HomePageContent";
import { SITE_DESCRIPTION, SITE_TITLE } from "./lib/seo";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
};

export default function HomePage() {
  return <HomePageContent />;
}
