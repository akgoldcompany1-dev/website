import type { Metadata } from "next";
import { ServicePageView, serviceMetadata } from "@/components/site/ServicePageTemplate";
import { getServicePage } from "@/lib/content/services";

const page = getServicePage("/release-pledged-gold-hyderabad")!;

export const metadata: Metadata = serviceMetadata(page);

export default function ReleasePledgedGoldPage() {
  return <ServicePageView page={page} />;
}
