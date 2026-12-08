import type { Metadata } from "next";

export const SITE_URL = "https://vidyatraa.app";
export const SITE_NAME = "Vidyatraa";

export const SOCIAL_IMAGE = {
  url: "/social-image.jpg",
  width: 1024,
  height: 768,
  alt: "Vidyatraa mentor engaging warmly with a school student during academic outreach in India",
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  canonicalPath?: string;
};

/** Build consistent SEO, Open Graph, Twitter, canonical, and robots metadata for a route. */
export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  canonicalPath,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${canonicalPath ?? path}`;
  const pageUrl = `${SITE_URL}${path}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: pageUrl,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}
