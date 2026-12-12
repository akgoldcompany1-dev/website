"use client";

import { ArrowUpRight, Banknote, Gem, Handshake, Scale } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Reveal, SectionHead } from "@/components/ui";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { services, silverService } from "@/lib/site";

const icons = {
  scale: Scale,
  gem: Gem,
  banknote: Banknote,
  handshake: Handshake,
} as const;

function ServiceCard({
  index,
  title,
  copy,
  icon,
  href,
  image,
  imageAlt,
  delay,
}: {
  index: string;
  title: string;
  copy: string;
  icon: keyof typeof icons;
  href: string;
  image: string;
  imageAlt: string;
  delay: number;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const Icon = icons[icon];

  const track = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    node.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <Reveal delay={delay} className="h-full">
      <a
        ref={cardRef}
        href={href}
        onPointerMove={track}
        data-cursor="link"
        className="group glass glass-edge glass-gold relative flex h-full flex-col overflow-hidden rounded-[1.5rem] transition-[transform,box-shadow,border-color] duration-700 hover:-translate-y-1.5 hover:border-gold/45 hover:shadow-[0_30px_60px_-34px_rgba(96,72,34,0.6)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-line-soft">
          <Image
            src={image}
            alt={imageAlt}
            width={900}
            height={600}
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 46vw, 92vw"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="relative flex flex-1 flex-col p-6 sm:p-7">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(60% 55% at var(--mx, 50%) var(--my, 0%), rgba(236,193,121,0.16), transparent 70%)",
            }}
          />
          <span className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gold/10 blur-2xl transition-all duration-700 group-hover:bg-gold/20" />

          <div className="relative flex items-start justify-between">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 bg-[linear-gradient(140deg,rgba(247,232,198,0.16),rgba(216,178,100,0.04))] text-gold-bright transition-transform duration-700 group-hover:-translate-y-0.5">
              <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.3} aria-hidden="true" />
            </span>
            <span className="font-display text-[0.8rem] tracking-[0.22em] text-gold-bright tabular-nums">
              {index}
            </span>
          </div>

          <BilingualHeading
            as="h3"
            className="relative mt-7 font-display text-[1.32rem] leading-tight tracking-[0.01em] text-bone"
          >
            {title}
          </BilingualHeading>
          <p className="relative mt-3 flex-1 text-[0.86rem] leading-[1.75] text-ash">{copy}</p>

          <div className="relative mt-7 flex items-center justify-between border-t border-line-soft pt-4">
            <span className="text-[0.55rem] uppercase tracking-[0.26em] text-ash transition-colors duration-500 group-hover:text-gold-bright">
              Read more
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-bone/60 transition-all duration-500 group-hover:border-gold/50 group-hover:text-gold-bright">
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="section-shell relative overflow-hidden bg-obsidian/40 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--line-strong),transparent)]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(216,178,100,0.07),transparent_70%)] blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead
              index="02"
              eyebrow="Our Services"
              te="విలువ నిర్ణయం నుంచి నగదు వరకు — ఆలోచనాత్మక ప్రక్రియ."
              title={
                <>
                  A considered process,
                  <br />
                  from <span className="text-gold-gradient">valuation</span> to
                  cash.
                </>
              }
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[0.92rem] leading-[1.85] text-ash lg:pb-2">
              Five services, one standard: clarity. Each enquiry is handled by
              people who explain every figure before anything is agreed.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {services.map((service, i) => (
            <ServiceCard
              key={service.index}
              index={service.index}
              title={service.title}
              copy={service.copy}
              icon={service.icon}
              href={service.href}
              image={service.image}
              imageAlt={service.imageAlt}
              delay={0.06 * i}
            />
          ))}
        </div>

        {/* Silver gets a wide card of its own: it has a dedicated page with a
            3D hero, and a fifth square card would unbalance the four-card row. */}
        <Reveal delay={0.1} className="mt-4">
          <Link
            href={silverService.href}
            data-cursor="link"
            className="group glass glass-edge glass-gold relative grid overflow-hidden rounded-[1.5rem] transition-[transform,box-shadow,border-color] duration-700 hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_30px_60px_-34px_rgba(96,72,34,0.6)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line-soft sm:aspect-auto sm:border-b-0 sm:border-r">
              <Image
                src={silverService.image}
                alt={silverService.imageAlt}
                fill
                sizes="(min-width: 640px) 40vw, 92vw"
                loading="lazy"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_55%,rgba(0,0,0,0.35))]" />
            </div>

            <div className="relative flex flex-col justify-center p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[0.55rem] uppercase tracking-[0.24em] text-gold-bright">
                  Also at every branch
                </span>
                <span className="font-display text-[0.8rem] tracking-[0.22em] text-gold-bright tabular-nums">
                  {silverService.index}
                </span>
              </div>
              <BilingualHeading
                as="h3"
                className="mt-4 font-display text-[1.5rem] leading-tight text-bone transition-colors group-hover:text-gold-bright"
              >
                {silverService.title}
              </BilingualHeading>
              <p className="mt-3 max-w-lg text-[0.9rem] leading-[1.8] text-ash">
                {silverService.copy}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-line-soft pt-4">
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ash transition-colors group-hover:text-gold-bright">
                  Silver buyers in Hyderabad
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-bone/60 transition-all duration-500 group-hover:border-gold/50 group-hover:text-gold-bright">
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
