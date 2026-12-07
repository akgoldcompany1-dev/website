import type { Metadata } from "next";
import { ServicePageView, serviceMetadata } from "@/components/site/ServicePageTemplate";
import { getServicePage } from "@/lib/content/services";

const page = getServicePage("/gold-jewellery-buyers-hyderabad")!;

export const metadata: Metadata = serviceMetadata(page);

export default function GoldJewelleryBuyersPage() {
  return <ServicePageView page={page} />;
}
