import { NextResponse, type NextRequest } from "next/server";

/**
 * Off-topic WordPress content that must not be redirected into a gold page.
 *
 * These URLs were part of the previous site's blog (a DEI report and a
 * healthcare/Salesforce case study). They have nothing to do with gold buying,
 * so sending them to a money page would be a soft 404 and a relevance signal
 * against the site. A 410 tells Google the page is gone and stops it being
 * recrawled, which is the correct outcome for content that will never return.
 */
const GONE = new Set([
  "/2024-diversity-equity-and-inclusion-report",
  "/salesforce-integration-generates-hn-success-in-healthcare",
]);

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (GONE.has(pathname)) {
    return new NextResponse(
      "410 Gone — this page has been permanently removed.\n\nSell gold in Hyderabad: https://akgoldcompany.com/sell-gold-hyderabad\n",
      {
        status: 410,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "x-robots-tag": "noindex",
        },
      },
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/2024-diversity-equity-and-inclusion-report/:path*",
    "/salesforce-integration-generates-hn-success-in-healthcare/:path*",
  ],
};
