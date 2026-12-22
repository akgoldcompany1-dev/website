import type { Metadata } from "next";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbNode, graph, pageMetadata, webPageNode } from "@/lib/seo";
import { site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Privacy", path: "/privacy" },
];

export const metadata: Metadata = pageMetadata({
  title: "Privacy | AK Gold Company",
  description:
    "How AK Gold Company handles the details you share through this website: enquiry forms, WhatsApp, phone and website analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Privacy · AK Gold Company"
        h1="Privacy"
        intro={[
          "This page explains what happens to the details you share when you use this website or contact AK Gold Company through it. It covers the website only, and it is written to match how the site is actually built.",
        ]}
        crumbs={crumbs}
      />

      <Section>
        <div className="max-w-3xl space-y-10">
          {[
            {
              h2: "Enquiry and contact forms",
              copy: [
                "The forms on this website do not send your details to a server. When you submit a form, the site prepares a WhatsApp message with the details you entered and opens WhatsApp so you can send it yourself.",
                "Nothing you type into a form is stored on this website. Once you press send in WhatsApp, the message is handled by WhatsApp and received by AK Gold Company so we can answer your enquiry.",
              ],
            },
            {
              h2: "Phone and WhatsApp",
              copy: [
                "If you call or message the number listed on this site, we receive your phone number and the details you choose to share. We use them only to answer your enquiry about selling gold or silver.",
                "We do not send marketing messages unrelated to your enquiry, and we do not sell your details.",
              ],
            },
            {
              h2: "Website analytics",
              copy: [
                "The website uses Google Tag Manager and the Google tag (Google Ads, and Google Analytics 4 when it is enabled). These measure page visits and which buttons are used — such as call clicks, WhatsApp clicks, direction clicks and form submissions.",
                "The analytics events record the action, the page address and the type of enquiry. They do not send what you typed into a form, and no customer list is uploaded to an analytics platform.",
                "Google processes this measurement data under its own privacy terms. You can limit advertising cookies in your browser or Google account settings.",
              ],
            },
            {
              h2: "Storage on your device",
              copy: [
                "The site stores your chosen colour theme in your browser's local storage, and remembers within a browser session that the enquiry pop-up has been shown. These are not shared with anyone.",
              ],
            },
            {
              h2: "Your questions",
              copy: [
                `For any question about how your details are handled, call ${site.phoneDisplay} or email ${site.email}.`,
              ],
            },
          ].map((block) => (
            <article key={block.h2}>
              <BilingualHeading
                as="h2"
                className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight text-bone"
              >
                {block.h2}
              </BilingualHeading>
              <div className="mt-4 space-y-4">
                {block.copy.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-[0.93rem] leading-[1.9] text-ash"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand />
      <JsonLd
        data={graph([
          webPageNode({
            path: "/privacy",
            title: "Privacy | AK Gold Company",
            description:
              "How AK Gold Company handles details shared through this website, enquiry forms, WhatsApp, phone and analytics.",
          }),
          breadcrumbNode(crumbs),
        ])}
      />
    </PageShell>
  );
}
