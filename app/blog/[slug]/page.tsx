import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ContentBlocks, FaqList, RelatedLinks } from "@/components/site/ContentBlocks";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import {
  articleNode,
  breadcrumbNode,
  faqNode,
  graph,
  pageMetadata,
  webPageNode,
} from "@/lib/seo";
import { blogPosts } from "@/lib/content/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) return {};

  return pageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${slug}`,
    keywords: [post.keyword],
    type: "article",
    image: post.image.src,
    publishedTime: post.published,
    modifiedTime: post.modified,
  });
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog" },
    { name: post.title, path: `/blog/${slug}` },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow={`${post.readingTime} · Updated ${new Date(post.modified).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}`}
        h1={post.title}
        intro={post.intro}
        crumbs={crumbs}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[1.4rem] border border-line">
              <Image
                src={post.image.src}
                alt={post.image.alt}
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
                priority
              />
              <div className="image-fade absolute inset-0" />
            </div>

            <ContentBlocks sections={post.sections} />

            <div className="mt-12 rounded-[1.3rem] border border-gold/25 bg-veil-soft p-6">
              <BilingualHeading
                as="h2"
                className="text-[0.58rem] uppercase tracking-[0.26em] text-gold-bright"
              >
                In short
              </BilingualHeading>
              <ul className="mt-4 space-y-2.5">
                {post.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-3 text-[0.88rem] leading-[1.8] text-bone/80">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="glass glass-gold rounded-[1.3rem] p-5">
                <p className="eyebrow">Related</p>
                <ul className="mt-4 space-y-3">
                  {post.related.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-start justify-between gap-3 text-[0.85rem] leading-snug text-bone/80 transition-colors hover:text-gold-bright"
                      >
                        {link.label}
                        <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 text-ash" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-[1.3rem] border border-line-soft bg-veil-soft p-5">
                <p className="text-[0.55rem] uppercase tracking-[0.24em] text-gold-bright">
                  Sell at today&rsquo;s rate
                </p>
                <p className="mt-3 text-[0.84rem] leading-[1.8] text-ash">
                  Free valuation at five Hyderabad branches. Call for the
                  per-gram rate before you travel.
                </p>
                <Link
                  href="/locations"
                  className="mt-4 inline-flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.18em] text-gold-bright transition-colors hover:text-gold-bright"
                >
                  Find your branch
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <FaqList items={post.faqs} tone="soft" heading="Quick answers" />
      <CtaBand />
      <RelatedLinks
        heading="More guides"
        links={blogPosts
          .filter((entry) => entry.slug !== post.slug)
          .slice(0, 4)
          .map((entry) => ({ href: `/blog/${entry.slug}`, label: entry.title }))}
      />

      <JsonLd
        data={graph([
          webPageNode({
            path: `/blog/${slug}`,
            title: post.metaTitle,
            description: post.metaDescription,
          }),
          breadcrumbNode(crumbs),
          articleNode({
            title: post.title,
            description: post.metaDescription,
            path: `/blog/${slug}`,
            published: post.published,
            modified: post.modified,
          }),
          faqNode(post.faqs, `/blog/${slug}`),
        ])}
      />
    </PageShell>
  );
}
