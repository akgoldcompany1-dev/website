import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Telugu, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/lib/theme";
import { THEME_STORAGE_KEY } from "@/lib/theme-storage";
import { JsonLd } from "@/components/site/JsonLd";
import { Analytics } from "@/components/site/Analytics";
import { EnquiryPopup } from "@/components/site/EnquiryPopup";
import { FloatingButtons } from "@/components/site/FloatingButtons";
import { TrackedActions } from "@/components/site/TrackedActions";
import { graph, organizationNode, websiteNode } from "@/lib/seo";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

/**
 * Playfair Display carries real 500–700 weights, which is what makes headings
 * look solid instead of thin. Instrument Serif (the previous face) only exists
 * at 400, so any "bold" heading would have been synthetically smeared.
 */
const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * Telugu is loaded without preload so it is fetched only where a Telugu block
 * exists, and costs nothing on the English pages.
 */
const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "600"],
  variable: "--font-telugu",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gold Buyers in Hyderabad | Sell Gold for Instant Cash | AK Gold",
    template: "%s",
  },
  description:
    "Sell gold in Hyderabad with free purity testing and a price based on today's market rate. Five branches across Hyderabad. Cash or bank transfer the same day.",
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "gold buyers in hyderabad",
    "sell gold in hyderabad",
    "old gold buyers hyderabad",
    "broken gold buyers hyderabad",
    "gold jewellery buyers hyderabad",
    "gold buyers kukatpally",
    "gold buyers chanda nagar",
    "gold rate today hyderabad",
  ],
  alternates: { canonical: SITE_URL },
  // Square PNG icons at the 48 px multiples Google Search asks for. The
  // 180 px file is the Apple touch icon, and app/icon.png stays as the
  // fallback for browsers that ignore the list.
  icons: {
    icon: [
      { url: "/brand/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: site.name,
    title: "Gold Buyers in Hyderabad | Sell Gold for Instant Cash | AK Gold",
    description:
      "Free purity testing, market-linked rates and same-day payment at five Hyderabad branches. Old, broken and pledged gold accepted.",
    images: [
      {
        url: `${SITE_URL}/images/og-ak-gold.jpg`,
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gold Buyers in Hyderabad | AK Gold Company",
    description:
      "Sell old, broken or pledged gold at five Hyderabad branches. Free valuation, payment the same day.",
    images: [`${SITE_URL}/images/og-ak-gold.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // OWNER ACTION: paste the Google Search Console HTML tag here once the
  // property is verified; nothing else is needed to prove ownership.
  // verification: { google: "..." },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#080806" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

// Resolve the theme before first paint so no visitor sees the wrong palette.
const themeScript = `(function(){try{var key="${THEME_STORAGE_KEY}";var saved=localStorage.getItem(key);var theme=saved==="light"||saved==="dark"?saved:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=theme;}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${telugu.variable}`}
    >
      <head>
        <script
          // Applies the saved or system theme before the page paints.
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TFSJHMH8');`,
          }}
        />
        {/* Google tag stub. Defines gtag() before any click can happen, so a
            call conversion is queued instead of lost while gtag.js loads.
            gtag.js itself is loaded once, from <Analytics />, for the Google
            Ads tag AW-18626517686. Do not add a second Google tag for the same
            ID in GTM (container GTM-TFSJHMH8), or calls count twice. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};`,
          }}
        />
      </head>
      <body className="bg-ink text-bone antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TFSJHMH8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <ThemeProvider>{children}</ThemeProvider>
        <EnquiryPopup />
        <FloatingButtons />
        {/* Mounted once, site-wide: records call and WhatsApp clicks on every
            page. */}
        <TrackedActions />
        {/* Loads the Google tag (Google Ads, plus GA4 when configured). */}
        <Analytics />
        {/* Business + site entities only; each page supplies its own WebPage
            node so the homepage does not declare it twice. */}
        <JsonLd data={graph([organizationNode(), websiteNode()])} />
      </body>
    </html>
  );
}
