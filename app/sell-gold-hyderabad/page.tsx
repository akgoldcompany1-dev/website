import type { Metadata } from "next";
import { ServicePageView, serviceMetadata } from "@/components/site/ServicePageTemplate";
import { getServicePage } from "@/lib/content/services";

const page = getServicePage("/sell-gold-hyderabad")!;

export const metadata: Metadata = serviceMetadata(page);

export default function SellGoldHyderabadPage() {
  return <ServicePageView page={page} />;
}
