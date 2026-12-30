
import type { NextConfig } from "next";

const scriptPolicy =
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Content-Security-Policy",
    value: `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; ${scriptPolicy}; font-src 'self'; connect-src 'self' ws:; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests`,
  },
];

const legacy = [
  ["Index", "/"],
  ["aboutus", "/about"],
  ["visionmission", "/about/vision-mission"],
  ["mission", "/about/vision-mission"],
  ["whatwedo", "/services"],
  ["Events", "/services/events-exhibitions"],
  ["Trade", "/services/international-trade-promotion"],
  ["Business", "/services/business-market-research"],
  ["Marketing", "/services/marketing-promotion"],
  ["Travel", "/services/travel-visa-assistance"],
  ["VisaTravel", "/services/travel-visa-assistance"],
  ["Logistics", "/services/logistics"],
  ["boothconstruction", "/services/booth-design-construction"],
  ["sectors", "/industries"],
  ["Textile", "/industries/fashion-textiles-garments"],
  ["Food", "/industries/food-beverage"],
  ["Healthcare", "/industries/healthcare-pharma"],
  ["Automobile", "/industries/automotive"],
  ["Dental", "/industries/dental-technology"],
  ["Paper", "/industries/paper-machinery"],
  ["Building", "/industries/building-construction"],
  ["Printing", "/industries/printing-packaging"],
  ["Beauty", "/industries/beauty-wellness"],
  ["eventsshows", "/exhibitions"],
  ["tradeshows", "/exhibitions"],
  ["Contact", "/contact"],
  ["enquiry", "/enquiry"],
] as const;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  async redirects() {
    return [
      // Legacy .in domains redirect to canonical .com www domain.
      ...["accordexpo.in", "www.accordexpo.in"].map((host) => ({
        source: "/:path*",
        has: [
          {
            type: "host" as const,
            value: host.replaceAll(".", "\\."),
          },
        ],
        destination: "https://www.accordexpo.com/:path*",
        permanent: true,
      })),

      // Existing legacy URL redirects.
      ...legacy.flatMap(([oldPath, destination]) => {
        const homeRoute = {
          source: `/Home/${oldPath}`,
          destination,
          permanent: true,
        };

        return oldPath.toLowerCase() === destination.slice(1).toLowerCase()
          ? [homeRoute]
          : [
              {
                source: `/${oldPath}`,
                destination,
                permanent: true,
              },
              homeRoute,
            ];
      }),
    ];
  },
};

export default nextConfig;
