import type { NextConfig } from "next";

/**
 * Legacy WordPress URLs are redirected here so the rebuild does not lose the
 * equity of pages that are already indexed. Permanent = 308, which Google
 * treats as a permanent redirect and preserves nearly all link signals.
 *
 * Off-topic blog posts that should not exist at all return 410 from
 * middleware.ts instead of being redirected into a gold page.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1200, 1600, 1920],
  },
  async redirects() {
    return [
      // Duplicate / draft service pages.
      { source: "/services-original", destination: "/services", permanent: true },
      { source: "/services-original/:path*", destination: "/services", permanent: true },
      { source: "/service", destination: "/services", permanent: true },
      // Contact route was /contact-us/ on WordPress.
      { source: "/contact-us", destination: "/contact", permanent: true },
      // Blog lived on /blogs/ with dated slugs.
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog", permanent: true },
      { source: "/blog/:year(\\d{4})/:slug", destination: "/blog", permanent: true },
      // Common WordPress entry points.
      { source: "/home", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/sell-gold", destination: "/sell-gold-hyderabad", permanent: true },
      // Legacy /branches/<area> URLs map to the five verified branch pages.
      // Only verified branches are listed: an unknown area such as Manikonda
      // must return 404, not redirect to a branch page that does not exist.
      { source: "/branches", destination: "/locations", permanent: true },
      { source: "/branches/kukatpally", destination: "/locations/kukatpally", permanent: true },
      { source: "/branches/chanda-nagar", destination: "/locations/chanda-nagar", permanent: true },
      { source: "/branches/chinthal", destination: "/locations/chinthal", permanent: true },
      { source: "/branches/beeramguda", destination: "/locations/beeramguda", permanent: true },
      { source: "/branches/punjagutta", destination: "/locations/punjagutta", permanent: true },
      { source: "/doorstep-gold-buying", destination: "/doorstep-gold-buying-hyderabad", permanent: true },
      { source: "/doorstep-silver-buying", destination: "/doorstep-silver-buying-hyderabad", permanent: true },
      { source: "/old-gold", destination: "/old-gold-buyers-hyderabad", permanent: true },
      { source: "/gold-rate", destination: "/gold-rate-today-hyderabad", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
