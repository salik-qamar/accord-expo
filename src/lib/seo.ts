import type { Metadata } from "next";
import { siteUrl } from "@/lib/env";
import { site } from "@/content/site";
import { absoluteContact } from "@/lib/utils";

export function metadata(title: string, description: string, path = "/"): Metadata {
  const canonical = new URL(path, siteUrl);
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: site.name, type: "website", locale: "en_IN", images: [{ url: "/images/exhibition-crowd.jpg", width: 1400, height: 600, alt: "International exhibition floor" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/images/exhibition-crowd.jpg"] },
  };
}

export function breadcrumbJson(items: { name: string; path: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: new URL(item.path, siteUrl).toString() })) };
}

export function organizationJson() {
  const contact = absoluteContact();
  return { "@context": "https://schema.org", "@type": "Organization", "@id": new URL("/#organization", siteUrl).toString(), name: site.name, url: siteUrl.toString(), logo: new URL("/brand/accord-expo-logo-transparent.png", siteUrl).toString(), description: site.description, email: contact.email, telephone: contact.phone, address: { "@type": "PostalAddress", streetAddress: "34, Top Floor, Masihgarh, Sukhdev Vihar", addressLocality: "New Delhi", postalCode: "110025", addressCountry: "IN" } };
}

export function websiteJson() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": new URL("/#website", siteUrl).toString(), name: site.name, url: siteUrl.toString(), publisher: { "@id": new URL("/#organization", siteUrl).toString() } };
}
