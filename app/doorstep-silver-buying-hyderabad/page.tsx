import type { Metadata } from "next";
import { DoorstepPageView, doorstepMetadata } from "@/components/site/DoorstepPageView";
import { getDoorstepPage } from "@/lib/content/doorstep";

const page = getDoorstepPage("/doorstep-silver-buying-hyderabad")!;

export const metadata: Metadata = doorstepMetadata(page);

export default function DoorstepSilverBuyingPage() {
  return <DoorstepPageView page={page} />;
}
