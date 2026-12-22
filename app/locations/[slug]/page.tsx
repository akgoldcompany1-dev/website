import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { FaqList, RelatedLinks } from "@/components/site/ContentBlocks";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import {
  branchNode,
  breadcrumbNode,
  faqNode,
  graph,
  pageMetadata,
  webPageNode,
} from "@/lib/seo";
import { branches, servicePages, site, waLink } from "@/lib/site";
import { branchContent } from "@/lib/content/branches";
import { WhatsAppIcon } from "@/components/icons";

export function generateStaticParams() {
  return branchContent.map((branch) => ({ slug: branch.slug }));
}

export const dynamicParams = false;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const content = branchContent.find((entry) => entry.slug === slug);
  const branch = branches.find((entry) => entry.slug === slug);
  if (!content || !branch) return {};
  const area = branch.area;

  return pageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: `/locations/${slug}`,
    keywords: [
      `gold buyers in ${area}`,
      `old gold buyers in ${area}`,
      `silver buyers in ${area}`,
      `sell gold in ${area}`,
      `gold buyers near ${area}`,
    ],
    // Uses the default 1200×630 share image: the branch artwork is portrait
    // and looked cropped in link previews.
  });
}

export default async function BranchPage({ params }: Params) {
  const { slug } = await params;
  const content = branchContent.find((entry) => entry.slug === slug);
  const branch = branches.find((entry) => entry.slug === slug);
  if (!content || !branch) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: branch.name, path: `/locations/${slug}` },
  ];

  const nearby = branches.filter((entry) => entry.slug !== slug);

  return (
    <PageShell>
      <PageHero
        eyebrow={`${branch.category} · ${branch.pincode}`}
        h1={content.h1}
        intro={content.intro}
        crumbs={crumbs}
        directions={branch.directions}
        branchSlug={branch.slug}
        note={site.hoursNote}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="glass glass-gold rounded-[1.5rem] p-6 sm:p-8">
              <p className="eyebrow">{branch.fullName}</p>
              <address className="mt-4 not-italic">
                <span className="block text-[1.05rem] leading-[1.6] text-bone">
                  {branch.streetAddress}
                </span>
                <span className="mt-1 block text-[0.9rem] text-ash">
                  {branch.locality}, {branch.region} {branch.pincode}
                </span>
              </address>

              <dl className="mt-6 grid gap-4 border-t border-line-soft pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[0.55rem] uppercase tracking-[0.22em] text-ash">
                    Phone
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={branch.phoneHref}
                      data-track="call"
                      className="inline-flex items-center gap-2 text-[0.9rem] text-bone tabular-nums transition-colors hover:text-gold-bright"
                    >
                      <Phone className="h-3 w-3 text-gold" strokeWidth={1.6} aria-hidden="true" />
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.55rem] uppercase tracking-[0.22em] text-ash">
                    Timings
                  </dt>
                  <dd className="mt-1.5 text-[0.9rem] text-bone/85">
                    {site.hoursDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.55rem] uppercase tracking-[0.22em] text-ash">
                    Pincode
                  </dt>
                  <dd className="mt-1.5 text-[0.9rem] text-bone/85 tabular-nums">
                    {branch.pincode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.55rem] uppercase tracking-[0.22em] text-ash">
                    Landmark
                  </dt>
                  <dd className="mt-1.5 text-[0.9rem] text-bone/85">{branch.badge}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-line-soft pt-5">
                <a
                  href={branch.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="directions"
                  className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-5 py-3 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-on-gold"
                >
                  <Navigation className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Get directions
                </a>
                <a
                  href={waLink(
                    `Hello AK Gold Company, I would like to visit the ${branch.name} branch. Please share today's rate.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.62rem] uppercase tracking-[0.18em] text-bone/80 transition-colors hover:border-gold/45 hover:text-gold-bright"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-gold" />
                  WhatsApp this branch
                </a>
                <a
                  href={branch.search}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.62rem] uppercase tracking-[0.18em] text-ash transition-colors hover:border-gold/45 hover:text-gold-bright"
                >
                  <MapPin className="h-3.5 w-3.5 text-gold-bright" strokeWidth={1.6} aria-hidden="true" />
                  Find on Maps
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-line">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="image-fade absolute inset-0" />
              <p className="absolute inset-x-0 bottom-0 p-4 text-[0.6rem] uppercase tracking-[0.2em] text-[#f2ece0]/80">
                Gold buying counter · {branch.name}
              </p>
            </div>
            <p className="mt-3 text-[0.68rem] leading-relaxed text-ash">
              Branch photographs are being added. We publish only real photos of
              our own counters — never stock imagery presented as a branch.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="soft" eyebrow="Getting here" title={`Directions to ${branch.name}`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ul className="space-y-3">
              {content.directions.map((line) => (
                <li key={line} className="flex gap-3 text-[0.9rem] leading-[1.8] text-ash">
                  <Navigation className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-bright" strokeWidth={1.5} aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-l border-gold/35 pl-4 text-[0.85rem] leading-[1.8] text-bone/75">
              {site.hoursNote}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {content.localNotes.map((note) => (
                <div key={note.title} className="glass rounded-2xl p-5">
                  <BilingualHeading
                    as="h3"
                    className="font-display text-[1.05rem] leading-tight text-bone"
                  >
                    {note.title}
                  </BilingualHeading>
                  <p className="mt-2 text-[0.82rem] leading-[1.75] text-ash">{note.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="At this branch" title="What you can sell here">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {servicePages.map((service) => (
            <li key={service.href}>
              <Link
                href={service.href}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line-soft bg-veil-soft p-4 transition-all duration-500 hover:border-gold/40"
              >
                <span className="text-[0.88rem] text-bone/85 transition-colors group-hover:text-gold-bright">
                  {service.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ash transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {content.telugu && (
        <section lang="te" className="relative overflow-hidden bg-obsidian/40 py-14 sm:py-20">
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl" style={{ fontFamily: "var(--font-telugu), var(--font-sans)" }}>
              <p className="text-[0.55rem] uppercase tracking-[0.26em] text-gold-bright">
                తెలుగులో
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.5rem,2.8vw,2.2rem)] leading-[1.25] text-bone">
                {content.telugu.heading}
              </h2>
              <div className="mt-5 space-y-4">
                {content.telugu.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-[0.98rem] leading-[1.95] text-ash">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <FaqList
        items={content.faqs}
        heading={`Questions about the ${branch.name} branch`}
      />

      <Section eyebrow="Other branches" title="Nearest alternatives">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {nearby.map((entry) => (
            <li key={entry.slug}>
              <Link
                href={`/locations/${entry.slug}`}
                className="group flex h-full flex-col justify-between gap-3 rounded-2xl border border-line-soft p-4 transition-colors hover:border-gold/40"
              >
                <span className="text-[0.9rem] text-bone/85 transition-colors group-hover:text-gold-bright">
                  {entry.name}
                </span>
                <span className="text-[0.72rem] leading-relaxed text-ash">
                  {entry.streetAddress} · {entry.pincode}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        branchSlug={branch.slug}
        title={`Sell gold or silver at our ${branch.name} branch`}
        copy={`Walk into our ${branch.name} branch with your gold or silver and a photo ID. Free valuation, no appointment, and you decide only after you hear the price.`}
      />

      <RelatedLinks
        heading="Before you visit"
        links={[
          { href: "/sell-gold-hyderabad", label: "How selling works" },
          { href: "/gold-rate-today-hyderabad", label: "Today's gold rate" },
          { href: "/faq", label: "Documents and paperwork" },
          { href: "/contact", label: "Contact the branch" },
        ]}
      />

      <JsonLd
        data={graph([
          webPageNode({
            path: `/locations/${slug}`,
            title: content.metaTitle,
            description: content.metaDescription,
          }),
          breadcrumbNode(crumbs),
          branchNode(branch),
          faqNode(content.faqs, `/locations/${slug}`),
        ])}
      />
    </PageShell>
  );
}
