import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { About } from "@/components/About";
import { CustomCursor, Preloader, ScrollProgress } from "@/components/Chrome";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Locations } from "@/components/Locations";
import { Nav } from "@/components/Nav";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { FaqList } from "@/components/site/ContentBlocks";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { breadcrumbNode, faqNode, graph, pageMetadata, webPageNode } from "@/lib/seo";
import { homeFaqs } from "@/lib/content/faqs";
import { servicePages } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Gold Buyers in Hyderabad | Sell Gold for Instant Cash | AK Gold",
  description:
    "Sell gold or silver in Hyderabad with free purity testing and a price based on today's market rate. Five branches and doorstep service. Cash or bank transfer the same day.",
  path: "/",
  keywords: [
    "gold buyers in hyderabad",
    "silver buyers in hyderabad",
    "sell gold in hyderabad",
    "old gold buyers in hyderabad",
    "old silver buyers in hyderabad",
    "broken gold buyers hyderabad",
    "gold buyers near me",
    "doorstep gold buying hyderabad",
  ],
});

const homeCrumbs = [{ name: "Home", path: "/" }];

export default function HomePage() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-on-gold"
      >
        Skip to content
      </a>

      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Nav />

      <main id="main" className="pb-20 lg:pb-0">
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Reviews />
        <Locations />
        <FaqList items={homeFaqs} tone="soft" />

        <section className="relative overflow-hidden py-14 sm:py-16">
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <BilingualHeading
              as="h2"
              className="text-[0.58rem] uppercase tracking-[0.26em] text-gold-bright"
            >
              Services at a glance
            </BilingualHeading>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {servicePages.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-line-soft bg-veil-soft p-4 text-[0.88rem] text-bone/85 transition-colors hover:border-gold/40 hover:text-gold-bright"
                  >
                    {service.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-ash transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.88rem] text-ash">
              Comparing counters before you sell?{" "}
              <Link
                href="/gold-buyers-in-hyderabad"
                className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
              >
                Compare gold buyers in Hyderabad
              </Link>
              .
            </p>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
      <MobileActionBar />

      <JsonLd
        data={graph([
          webPageNode({
            path: "/",
            title: "Gold Buyers in Hyderabad | AK Gold Company",
            description:
              "Sell gold in Hyderabad at five branches with free purity testing and payment the same day.",
          }),
          breadcrumbNode(homeCrumbs),
          faqNode(homeFaqs, "/"),
        ])}
      />
    </>
  );
}
