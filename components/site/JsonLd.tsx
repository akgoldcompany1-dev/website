/** Renders a JSON-LD block. Server-rendered so crawlers see it without JS. */
export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // Every value comes from lib/site.ts or page content, never user input.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
