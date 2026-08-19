import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";

export function createMetadata({
  title,
  description,
  path = "/",
  image = siteConfig.logo,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = path === "/" ? `${title} | ${siteConfig.name}` : `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [{ url: image, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: siteConfig.legalName,
    alternateName: ["CDRS", "CDRS World"],
    url: siteConfig.url,
    logo: siteConfig.logo,
    description: siteConfig.description,
    email: siteConfig.email,
    taxID: siteConfig.ein,
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.twitter,
      siteConfig.social.linkedin,
      siteConfig.social.youtube,
    ],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "5204 Caitlins Way",
        addressLocality: "Millsboro",
        addressRegion: "DE",
        postalCode: "19966",
        addressCountry: "US",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "House #27, Street 687, G-13/3",
        addressLocality: "Islamabad",
        postalCode: "44000",
        addressCountry: "PK",
      },
    ],
  };
}
