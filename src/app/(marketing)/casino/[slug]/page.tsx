import { Metadata } from "next";
import { notFound } from "next/navigation";
import CasinoReviewClient from "./CasinoReviewClient";
import JsonLd from "@/components/seo/JsonLd";
import { generateSEO } from "@/lib/seo";
import {
  buildSchemaGraph,
  aggregateRatingSchema,
  breadcrumbSchema,
  faqSchema,
  imageSchema,
  reviewSchema,
  webpageSchema,
  offerSchema,
} from "@/lib/seo/schemas";

import { buildApiUrl } from "@/config/api.config";
import { sanitizeEditorialText } from "@/lib/utils/sanitizeEditorialText";

const SITE_URL = "https://casinoreviewsbook.com";

async function getCasino(slug: string) {
  try {
    const res = await fetch(
      buildApiUrl(`/casinos/slug/${slug}`),
      {
        next: {
          revalidate: 3600,
        },
      },
    );

    if (!res.ok) return null;

    return res.json();
  } catch (err) {
    console.error(`Error fetching casino ${slug}:`, err);
    return null;
  }
}

async function fetchReviews(casinoId: string) {
  try {
    const res = await fetch(
      buildApiUrl(`/casino-reviews/casino/${casinoId}`),
    );

    if (!res.ok) return [];

    const data = await res.json();
    return Array.isArray(data) ? data : data?.reviews || [];
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const casino = await getCasino(slug);

  const casinoName = casino?.name?.trim() || "Online Casino";

  if (!casino) {
    return generateSEO({
      title: "Casino Not Found",
      description: "Casino review not found.",
      path: `/casino/${slug}`,
      noIndex: true,
      // robots: { index: false, follow: false },
    });
  }

  const currentYear = new Date().getFullYear();
  const ratingNum = casino.rating ? Number(casino.rating) : null;
  const ratingFormatted =
    ratingNum && ratingNum >= 1 && ratingNum <= 5
      ? ` (★ ${ratingNum.toFixed(1)}/5)`
      : "";
  const licenseText = casino.license_authority?.trim()
    ? `Licensed by ${casino.license_authority.trim()}`
    : "Verified Licensing";

  const baseTitle = `${casinoName} Review ${currentYear}${ratingFormatted}`;
  const seoTitle = baseTitle.length <= 49 ? `${baseTitle} | Bonuses` : baseTitle;

  return generateSEO({
    title: seoTitle,

    description:
      casino.meta_description?.trim() ||
      `Comprehensive ${currentYear} review of ${casinoName}. ${licenseText}. Discover safety ratings, withdrawal speed, RTP fairness, and player experience. Is ${casinoName} safe? Find out here.`,

    path: `/casino/${casino.slug}`,

    image: casino.featured_image,

    keywords: [
      casinoName,
      `${casinoName} review`,
      `${casinoName} bonus`,
      `${casinoName} casino`,
      `${casinoName} promo`,
      `${casinoName} withdrawal`,
      `${casinoName} deposit`,
      `is ${casinoName.toLowerCase()} legit`,
      `is ${casinoName.toLowerCase()} safe`,
      `${casinoName} payout speed`,
      "online casino review",
      "casino bonuses",
      "licensed casino",
      "casino rating",
    ],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  const casino = await getCasino(slug);
  const allReviews = casino ? await fetchReviews(casino.id) : [];

  if (!casino) {
    notFound();
  }

  const PAGE_URL = `${SITE_URL}/casino/${casino.slug}`;

  const graph = buildSchemaGraph({
    webpage: webpageSchema({
      url: PAGE_URL,
      title:
        casino.meta_title?.trim() ||
        `${casino.name} Review ${new Date().getFullYear()}`,
      datePublished: casino.created_at || undefined,
      dateModified: casino.updated_at || casino.created_at || undefined,
      description:
        casino.meta_description?.trim() ||
        casino.overview?.trim() ||
        casino.short_description?.trim() ||
        `${casino.name} casino review covering bonuses, games, payments and player experience.`,
    }),

    breadcrumb: breadcrumbSchema({
      pageUrl: PAGE_URL,
      items: [
        {
          name: "Home",
          url: SITE_URL,
        },
        {
          name: "Casinos",
          url: `${SITE_URL}/casinos`,
        },
        {
          name: casino.name,
          url: PAGE_URL,
        },
      ],
    }),

    review: reviewSchema({
      pageUrl: PAGE_URL,
      casinoName: casino.name,
      casinoId: casino.id,
      reviews: allReviews || [],
      editorialReview: {
        rating: casino.rating,
        authorName: "Casino Reviews Book Editorial Team",
        reviewBody:
          sanitizeEditorialText(casino.editor_view) ||
          sanitizeEditorialText(casino.overview) ||
          sanitizeEditorialText(casino.short_description) ||
          `${casino.name} is an audited online casino rated ${casino.rating || 4.5}/5, reviewed for ${casino.license_authority?.trim() || "licensing safety"}, bonuses, and ${casino.withdrawal_time?.trim() || "withdrawal speeds"}.`,
        datePublished: casino.created_at,
        dateModified: casino.updated_at,
      },
    }),
    aggregateRating:
      aggregateRatingSchema({
        pageUrl: PAGE_URL,
        casinoName: casino.name,
        reviews: allReviews || [],
        fallbackRating: casino.rating,
        fallbackCount: casino.visits
          ? Math.max(Math.min(Math.floor(Number(casino.visits) / 50), 250), 15)
          : 15,
      }) ?? undefined,
    offer:
      //  casino?.bonuses?.length
      //     ? offerSchema({
      //         pageUrl: PAGE_URL,
      //         casinoName: casino.name,
      //         offerUrl:
      //           casino.affiliate_url ?? casino.website_url,
      //         bonuses: casino.bonuses,
      //       })
      //     : undefined,
      offerSchema({
        pageUrl: PAGE_URL,
        casinoName: casino.name,
        offerUrl: casino.affiliate_url ?? casino.website_url,
        bonuses: casino.bonuses || [],
      }) ?? undefined,

    image: casino.featured_image
      ? imageSchema({
          imageUrl: casino.featured_image,
          pageUrl: PAGE_URL,
          caption: `${casino.name} Casino Review`,
        })
      : undefined,

    faq: faqSchema({
      pageUrl: PAGE_URL,
      faqs: casino.faqs?.length
        ? casino.faqs
        : [
            {
              question: `Is ${casino.name} licensed and legit?`,
              answer: `Yes, ${casino.name} operates under ${casino.license_authority?.trim() || "recognized international gaming regulations"} and secures player data and banking transactions with 256-bit SSL encryption.`,
            },
            {
              question: `How fast are withdrawals at ${casino.name}?`,
              answer: `Withdrawals at ${casino.name} typically process within ${casino.withdrawal_time?.trim() || "24–48 hours"}, depending on the chosen banking method and account KYC verification status.`,
            },
            {
              question: `What is the welcome bonus and minimum deposit at ${casino.name}?`,
              answer: `${casino.name} offers ${casino.bonuses?.[0]?.title || casino.bonuses?.[0]?.amount || "a competitive welcome package"} with a minimum deposit starting around ${casino.minimum_deposit || "10–20"}. Always verify wagering requirements before claiming.`,
            },
            {
              question: `What payment methods does ${casino.name} accept?`,
              answer: `${casino.name} supports major cards (Visa, Mastercard), e-wallets (Skrill, Neteller), bank transfers, and cryptocurrencies where permitted by local jurisdiction.`,
            },
            {
              question: `How does Casino Reviews Book rate ${casino.name}?`,
              answer: `Our editorial team evaluates ${casino.name} on licensing transparency, payout consistency, bonus wagering fairness, game providers, and support responsiveness, awarding it ${casino.rating || 4.5}/5.`,
            },
          ],
    }),
  });

  return (
    <>
      <JsonLd data={graph} />
      <CasinoReviewClient casino={casino} />
    </>
  );
}
