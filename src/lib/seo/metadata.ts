import { SITE } from "@/constants";
import { Metadata } from "next";

export interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
}

export function generateSEO({
  title,
  description,
  path = "",
  image = "/icons/og-image.png",
  keywords = [],
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
}: SEOProps): Metadata {
  const cleanPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  const siteUrl = SITE.url.replace(/\/+$/, "");
  const url = `${siteUrl}${cleanPath}`;
  const ogImage = image || SITE.ogImage || "/icons/og-image.png";
  const absoluteOgImage = ogImage.startsWith("http")
    ? ogImage
    : `${siteUrl}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`;

  const safeTitle = (() => {
    if (!title) return title;
    if (title.length <= 60) return title;
    const stripped = title
      .replace(/\s*[|\-–—]\s*(Casino Reviews Book|Casino Guides|Casino News).*$/i, "")
      .trim();
    if (stripped.length > 0 && stripped.length <= 60) return stripped;
    return title.slice(0, 60).replace(/\s+\S*$/, "").replace(/[,|\-–—:;]+$/, "").trim();
  })();

  const expandedDescription =
    description && description.length > 0 && description.length < 110
      ? `${description.replace(/[.!?]+$/, "")}. Read full verified analysis at Casino Reviews Book.`
      : description;

  const safeDescription =
    expandedDescription && expandedDescription.length > 155
      ? expandedDescription.slice(0, 152).replace(/\s+\S*$/, "") + "..."
      : expandedDescription;

  return {
    metadataBase: new URL(SITE.url),
    title: safeTitle,
    description: safeDescription,
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "x-default": url,
      },
    },
    applicationName: SITE.applicationName,
    category: "Casino",
    referrer: "strict-origin-when-cross-origin",
    authors: authors?.length
      ? authors.map((name) => ({ name }))
      : [{ name: SITE.author || SITE.name }],
    creator: SITE.author || SITE.name,
    publisher: SITE.publisher || SITE.name,

    robots: {
      index: !noIndex,
      follow: !noIndex,
      nocache: false,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-image-preview": "large",
        "max-video-preview": -1,
        "max-snippet": -1,
      },
    },

    openGraph: {
      title: safeTitle,
      description: safeDescription,
      url,
      siteName: SITE.name,
      locale: SITE.locale || "en_US",
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: safeTitle,
        },
      ],
      ...(publishedTime && {
        publishedTime,
      }),

      ...(modifiedTime && {
        modifiedTime,
      }),
    },

    twitter: {
      card: "summary_large_image",
      site: SITE.name,
      title: safeTitle,
      description: safeDescription,
      creator: SITE.author || SITE.name,
      images: [ogImage],
    },
    appleWebApp: {
      capable: true,
      title: SITE.name,
      statusBarStyle: "default",
    },

    formatDetection: {
      telephone: false,
      address: false,
      email: false,
    },
    appLinks: {
      web: {
        url: url,
        should_fallback: true,
      },
    },
    archives: [url],

    other: {
      "theme-color": "#0F172A",

      "color-scheme": "light",
      "article:section": section ?? "",

      "article:tag": tags?.join(", ") ?? "",

      HandheldFriendly: "true",

      MobileOptimized: "320",

      rating: "general",
    },
  };
}
