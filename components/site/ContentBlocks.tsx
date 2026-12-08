import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ContentSection } from "@/lib/content/services";
import { BilingualHeading } from "@/components/site/BilingualHeading";

export function ContentBlocks({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="space-y-12 sm:space-y-16">
      {sections.map((section) => (
        <article key={section.h2} className="max-w-3xl">
          <BilingualHeading
            as="h2"
            className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.15] text-bone"
          >
            {section.h2}
          </BilingualHeading>

          {section.paragraphs && (
            <div className="mt-5 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="text-[0.93rem] leading-[1.9] text-ash"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {section.bullets && (
            <ul className="mt-5 space-y-3">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet.slice(0, 40)}
                  className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {section.steps && (
            <ol className="mt-6 space-y-4">
              {section.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="glass flex gap-4 rounded-2xl p-5"
                >
                  <span className="font-display text-[1.05rem] leading-none text-gold-bright tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[0.92rem] font-medium tracking-[0.01em] text-bone">
                      {step.title}
                    </span>
                    <span className="mt-1.5 block text-[0.88rem] leading-[1.8] text-ash">
                      {step.copy}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          )}

          {section.note && (
            <p className="mt-6 border-l border-gold/35 pl-4 text-[0.86rem] leading-[1.8] text-bone/75">
              {section.note}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

export function FaqList({
  items,
  heading = "Questions people ask before visiting",
  tone = "page",
}: {
  items: { q: string; a: string }[];
  heading?: string;
  tone?: "page" | "soft";
}) {
  return (
    <section
      className={`relative overflow-hidden ${
        tone === "soft" ? "bg-obsidian/40" : ""
      } py-14 sm:py-20`}
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <BilingualHeading
              as="h2"
              className="mt-4 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] text-bone"
            >
              {heading}
            </BilingualHeading>
            <p className="mt-4 max-w-sm text-[0.88rem] leading-[1.8] text-ash">
              Straight answers, no sales language. If your question is not here,
              call the branch and ask before you travel.
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-gold-bright transition-colors hover:text-gold"
            >
              All selling questions
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-line-soft border-y border-line-soft">
              {items.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="text-[0.95rem] leading-snug text-bone transition-colors group-hover:text-gold-bright">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-gold-bright transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl pr-6 text-[0.89rem] leading-[1.85] text-ash">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RelatedLinks({
  links,
  heading = "Related reading",
}: {
  links: { href: string; label: string }[];
  heading?: string;
}) {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <BilingualHeading
          as="h2"
          className="text-[0.6rem] uppercase tracking-[0.28em] text-gold-bright"
        >
          {heading}
        </BilingualHeading>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-line-soft bg-veil-soft p-4 transition-all duration-500 hover:border-gold/40"
              >
                <span className="text-[0.85rem] leading-snug text-bone/85 transition-colors group-hover:text-gold-bright">
                  {link.label}
                </span>
                <ArrowUpRight
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ash transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
