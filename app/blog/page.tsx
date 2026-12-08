import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbNode, graph, pageMetadata, webPageNode } from "@/lib/seo";
import { blogPosts } from "@/lib/content/blog";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/blog" },
];

export const metadata: Metadata = pageMetadata({
  title: "Selling Gold in Hyderabad: Guides & Worked Examples | AK Gold",
  description:
    "Practical guides for selling gold in Hyderabad — bills, purity, making charges, cash limits and worked price examples, written for people deciding this week.",
  path: "/blog",
  keywords: ["selling gold hyderabad guide", "gold buyers hyderabad blog"],
});

export default function BlogIndexPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Guides · Hyderabad"
        h1="Selling Gold in Hyderabad: Guides"
        intro={[
          "Short, specific guides for the questions that actually stop a sale: do I need the bill, why is the offer lower than the shop price, what will ten grams fetch, and how much can be paid in cash.",
          "No history-of-gold essays. Every guide is written to be read before you walk into a branch.",
        ]}
        crumbs={crumbs}
      />

      <Section>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <li key={post.slug} className="h-full">
              <article className="glass glass-gold group flex h-full flex-col rounded-[1.4rem] p-6 transition-all duration-700 hover:-translate-y-1 hover:border-gold/45">
                <p className="text-[0.55rem] uppercase tracking-[0.22em] text-gold-bright">
                  {post.readingTime}
                </p>
                <BilingualHeading
                  as="h2"
                  className="mt-3 font-display text-[1.2rem] leading-[1.3] text-bone"
                >
                  <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-gold-bright">
                    {post.title}
                  </Link>
                </BilingualHeading>
                <p className="mt-3 flex-1 text-[0.84rem] leading-[1.75] text-ash">
                  {post.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-line-soft pt-4">
                  <time dateTime={post.published} className="text-[0.62rem] uppercase tracking-[0.16em] text-ash">
                    {new Date(post.published).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                  <Link
                    href={`/blog/${post.slug}`}
                    aria-label={`Read ${post.title}`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-bone/60 transition-all group-hover:border-gold/50 group-hover:text-gold-bright"
                  >
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
      <JsonLd
        data={graph([
          webPageNode({
            path: "/blog",
            title: "Selling Gold in Hyderabad: Guides",
            description:
              "Practical guides on selling gold in Hyderabad, from bills and purity to cash limits.",
          }),
          breadcrumbNode(crumbs),
        ])}
      />
    </PageShell>
  );
}
