import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { ScrollEffects } from "@/components/scroll-effects";
import { organizationJson, websiteJson } from "@/lib/seo";
import { siteUrl, publicEnv } from "@/lib/env";
import "./tailwind.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Accord Expo | International Exhibitions & Trade Promotion India",
    template: "%s | Accord Expo",
  },
  description:
    "International exhibition participation, trade promotion, booth design and exhibitor support for Indian exporters and global organisers. Based in New Delhi.",
  alternates: { canonical: siteUrl.origin },
  openGraph: {
    type: "website",
    siteName: "Accord Expo",
    title: "Accord Expo | International Exhibition & Trade Promotion",
    description:
      "Exhibition participation and trade promotion support for Indian exporters and international organisers.",
    url: siteUrl.origin,
    images: ["/images/exhibition-crowd.jpg"],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/exhibition-crowd.jpg"],
  },
  applicationName: "Accord Expo",
  robots:
    publicEnv.SITE_ENV === "production"
      ? { index: true, follow: true }
      : { index: false, follow: false },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071426",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      className="motion-safe:scroll-smooth"
      lang="en"
      data-scroll-behavior="smooth"
    >
      <body className="font-sans text-ink bg-white text-[14px] leading-[1.65] [text-rendering:optimizeLegibility]">
        <a
          href="#main"
          className="fixed left-4 -top-20 z-100 bg-ink text-white px-4 py-[.7rem] focus:top-4"
        >
          Skip to main content
        </a>
        <Header />
        <main className="overflow-clip" id="main">
          {children}
        </main>
        <Footer />
        <ScrollEffects />
        <JsonLd data={organizationJson()} />
        <JsonLd data={websiteJson()} />
      </body>
    </html>
  );
}
