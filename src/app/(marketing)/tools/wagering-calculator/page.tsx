import type { Metadata } from "next";
import { SITE } from "@/constants";
import { generateSEO } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildSchemaGraph,
  breadcrumbSchema,
  faqSchema,
  webpageSchema,
} from "@/lib/seo/schemas";
import WageringCalculatorClient from "./WageringCalculatorClient";

const PAGE_URL = `${SITE.url}/tools/wagering-calculator`;

export const metadata: Metadata = generateSEO({
  title: "Casino Bonus Wagering & EV Calculator (2026) — Free Rollover Tool",
  description:
    "Calculate casino bonus playthrough requirements, expected value (EV), and spins needed for any 30x, 35x, or 40x bonus or deposit+bonus wagering rule.",
  path: "/tools/wagering-calculator",
  keywords: [
    "casino wagering calculator",
    "bonus wagering requirement calculator",
    "casino bonus EV calculator",
    "playthrough calculator",
    "rollover requirement calculator",
    "slot wagering calculator",
  ],
});

export default function WageringCalculatorPage() {
  const graph = buildSchemaGraph({
    webpage: webpageSchema({
      url: PAGE_URL,
      title: "Casino Bonus Wagering & Expected Value (EV) Calculator",
      description:
        "Free interactive calculator to compute online casino bonus playthrough requirements, game contribution weighting, and statistical expected value.",
    }),
    breadcrumb: breadcrumbSchema({
      pageUrl: PAGE_URL,
      items: [
        { name: "Home", url: SITE.url },
        { name: "Bonuses", url: `${SITE.url}/bonuses` },
        { name: "Wagering Calculator", url: PAGE_URL },
      ],
    }),
    faq: faqSchema({
      pageUrl: PAGE_URL,
      faqs: [
        {
          question: "How do I calculate casino bonus wagering requirements?",
          answer:
            "Multiply either your Bonus amount (Bonus Only) or your Deposit + Bonus combined by the wagering multiplier (for example, 35x). Then divide by your game's contribution percentage (100% for most slots, 10% for table games).",
        },
        {
          question: "What is the difference between Bonus Only and Deposit + Bonus wagering?",
          answer:
            "A $100 deposit with a $100 bonus at 35x Bonus Only requires $3,500 in bets. At 35x Deposit + Bonus, you must wager $7,000 ($200 × 35) — doubling the playthrough needed before cashing out.",
        },
        {
          question: "What is a good casino bonus wagering requirement?",
          answer:
            "Wagering requirements between 20x and 35x Bonus Only are generally fair for online slots. Anything above 40x Deposit + Bonus makes achieving positive expected value difficult.",
        },
      ],
    }),
  });

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Casino Bonus Wagering & EV Calculator",
    url: PAGE_URL,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <>
      <JsonLd data={graph} />
      <JsonLd data={softwareAppSchema} />
      <WageringCalculatorClient />
    </>
  );
}
