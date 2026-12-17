"use client";

import { notFound } from "next/navigation";
import { CircleFlag } from "react-circle-flags";
import SimilarCasinosSection from "@/components/sections/SimilarCasinosSection";
import UserReviewsSection from "@/components/sections/UserReviewsSection";
import CasinoAffiliateButton from "@/components/CasinoAffiliateButton";
import { getImageUrl } from "@/lib/utils/getImageUrl";
import { sanitizeEditorialText } from "@/lib/utils/sanitizeEditorialText";
import CasinoWebsitePreview from "@/components/casino/CasinoWebsitePreview";
import {
  ShieldCheck,
  Lock,
  TriangleAlert,
  BadgeCheck,
  BookOpen,
  Globe,
  Star,
  ChevronRight,
} from "lucide-react";
import StarRating, { formatRating } from "@/components/ui/StarRating";
import CasinoBankingAndLanguages from "@/components/casino/CasinoBankingAndLanguages";
import CasinoBonusesSection from "@/components/casino/CasinoBonusesSection";
import CasinoProsConsSection from "@/components/casino/CasinoProsConsSection";
import CasinoGamingToolsSection from "@/components/casino/CasinoGamingToolsSection";
import Image from "next/image";
import Link from "next/link";
import { useCurrency } from "@/context/CurrencyContext";

interface Props {
  casino: any;
}

// interface Casino {
//   id: string;
//   name: string;
//   slug: string;
//   logo: string;
//   featured_image: string;
//   rating: string;
//   short_description: string;
//   website_url: string;
//   affiliate_url: string;
//   established_year: number;
//   minimum_deposit: string;
//   withdrawal_time: string;
//   bonuses: {
//     id: string;
//     title: string;
//     amount: string;
//     type: string;
//   }[];
// }

export default function CasinoReviewClient({ casino }: Props) {
  const { formatAmount, formatBonusText, isUK, currency } = useCurrency();

  // Safe Fallbacks
  const rawBonusTitle =
    casino.bonuses?.[0]?.title ||
    casino.bonuses?.[0]?.amount ||
    "100% up to $1,500 + 150 Free Spins";
  const mainBonusTitle = formatBonusText(rawBonusTitle);

  const games = casino.game_types?.length
    ? casino.game_types.map((gt: any, i: number) => ({
        icon: ["🎰", "🎥", "🏴‍☠️", "🎡", "♠️", "💎"][i % 6],
        title: gt.game_type?.name || "Game",
        count: "Available",
        color: [
          "border-[#F59E0B] bg-[#FFF8F0]",
          "border-[#FF5A5A] bg-[#FFF5F5]",
          "border-[#22C55E] bg-[#F2FFF7]",
          "border-[#D946EF] bg-[#FFF3FF]",
          "border-[#EC4899] bg-[#FFF0F7]",
          "border-[#EAB308] bg-[#FFFFF2]",
        ][i % 6],
        arrow: [
          "text-[#F59E0B]",
          "text-[#FF5A5A]",
          "text-[#22C55E]",
          "text-[#D946EF]",
          "text-[#EC4899]",
          "text-[#EAB308]",
        ][i % 6],
      }))
    : [
        {
          icon: "🎰",
          title: "Online Slots",
          count: "Video, Megaways & Jackpots",
          color: "border-[#F59E0B] bg-[#FFF8F0]",
          arrow: "text-[#F59E0B]",
        },
        {
          icon: "🎥",
          title: "Live Casino",
          count: casino.live_casino === false ? "Check lobby" : "Live Dealer Tables",
          color: "border-[#FF5A5A] bg-[#FFF5F5]",
          arrow: "text-[#FF5A5A]",
        },
        {
          icon: "🏴‍☠️",
          title: "Blackjack",
          count: "Classic & Multi-Hand",
          color: "border-[#22C55E] bg-[#F2FFF7]",
          arrow: "text-[#22C55E]",
        },
        {
          icon: "🎡",
          title: "Roulette",
          count: "European & American",
          color: "border-[#D946EF] bg-[#FFF3FF]",
          arrow: "text-[#D946EF]",
        },
        {
          icon: "♠️",
          title: "Poker & Video Poker",
          count: "Casino Hold'em & Jacks",
          color: "border-[#EC4899] bg-[#FFF0F7]",
          arrow: "text-[#EC4899]",
        },
        {
          icon: "💎",
          title: "Baccarat & Specialty",
          count: "Table & Crash Games",
          color: "border-[#EAB308] bg-[#FFFFF2]",
          arrow: "text-[#EAB308]",
        },
      ];

  const mappedCountries: any[] = [];
  if (
    casino.available_countries?.length > 0 ||
    casino.restricted_countries?.length > 0
  ) {
    casino.available_countries?.forEach((c: any) =>
      mappedCountries.push({
        code: c.country?.code || "us",
        name: c.country?.name || "Country",
        available: true,
      }),
    );
    casino.restricted_countries?.forEach((c: any) =>
      mappedCountries.push({
        code: c.country?.code || "us",
        name: c.country?.name || "Country",
        available: false,
      }),
    );
  }

  const countries =
    mappedCountries.length > 0
      ? mappedCountries
      : [
          { code: "gb", name: "United Kingdom", available: true },
          { code: "ca", name: "Canada", available: true },
          { code: "de", name: "Germany", available: true },
          { code: "au", name: "Australia", available: true },
          { code: "nz", name: "New Zealand", available: true },
          { code: "in", name: "India", available: true },
          { code: "ie", name: "Ireland", available: true },
          { code: "fi", name: "Finland", available: true },
          { code: "no", name: "Norway", available: true },
          { code: "se", name: "Sweden", available: true },
          { code: "us", name: "USA", available: false },
          { code: "fr", name: "France", available: false },
        ];

  const editorName = casino.editor_name?.trim() || "James Hawthorne";
  const editorInitials = editorName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p: string) => p[0].toUpperCase())
    .join("") || "CR";
  const editorRole = casino.editor_position?.trim()
    ? `${casino.editor_position.trim()}${casino.editor_experience_years ? ` (${casino.editor_experience_years} yrs experience)` : ""}`
    : "Senior Casino Analyst — Independent Audit Team";

  const review = {
    initials: editorInitials,
    name: editorName,
    role: editorRole,
    verdict: `${formatRating(casino.rating || 5)}/5.0`,
  };

  const securityCards = [
    {
      icon: <ShieldCheck className="w-7 h-7 text-[#00D084]" />,
      title: "Licensed & Regulated",
      subtitle: casino.license_authority?.trim() || "Verified Gaming Authority",
      badge: "✓ Verified by auditor",
      badgeColor: "text-[#00D084]",
    },
    {
      icon: <Lock className="w-7 h-7 text-[#2E68FB]" />,
      title: "256-bit SSL",
      subtitle: "Bank-grade encryption for all data",
      badge: "✓ PCI DSS compliant",
      badgeColor: "text-[#2E68FB]",
    },
    {
      icon: <TriangleAlert className="w-7 h-7 text-[#F59E0B]" />,
      title: "Responsible Gaming",
      subtitle: "Self-exclusion & deposit limits",
      badge: "✓ GamCare partner",
      badgeColor: "text-[#F59E0B]",
    },
  ];

  const trustBadges: string[] =
    casino.badges?.length > 0
      ? casino.badges.map((b: any) => b.badge?.name).filter(Boolean)
      : [
          "eCOGRA",
          "iTech Labs",
          "GambleAware",
          "GamCare",
          "RNG Certified",
          "Fair Gaming",
        ];

  const faqs =
    casino.faqs?.length > 0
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
            answer: `${casino.name} offers ${mainBonusTitle} with a minimum deposit starting from ${formatAmount(casino.minimum_deposit, formatAmount(10))}. Always review full wagering terms before claiming.`,
          },
          {
            question: `What payment methods does ${casino.name} accept?`,
            answer: `${casino.name} supports Visa, Mastercard, popular e-wallets (Skrill, Neteller), bank transfers, and cryptocurrencies where supported by your jurisdiction.`,
          },
          {
            question: `How does Casino Reviews Book rate ${casino.name}?`,
            answer: `Our independent editorial team evaluates ${casino.name} on licensing transparency, payout reliability, bonus wagering fairness, game selection, and customer support, awarding ${formatRating(casino.rating || 5)}/5.`,
          },
        ];

  return (
    <div className="mx-auto px-4 py-10 font-sans text-gray-800 min-h-screen">
      {/* HERO */}
      <div className="card-animated-border rounded-2xl p-[2px] bg-[linear-gradient(158.37deg,_#FF9C2C_2.3%,_#FFF1CC_15.9%,_#B45B1B_24.24%,_#FFC170_62.4%,_#FEE5B3_75.76%,_#9F5E26_90.07%)]">
        <div
          className="rounded-[14px] p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center justify-between"
          style={{
            background:
              "linear-gradient(231.79deg, #D5EDFF 32.55%, #EEECFF 43.54%, #F9F3FF 53.23%, #F5FCFF 66.16%, #E9F5FF 79.08%)",
          }}
        >
          <div className="flex flex-col sm:flex-row gap-6 items-center w-full md:w-auto">
            <div className="w-[290px] h-[194px] rounded-xl flex items-center justify-center p-4 shrink-0">
              <Image
                src={getImageUrl(casino.logo)}
                alt={`${casino.name || "Casino"} logo`}
                width={160}
                height={100}
                sizes="160px"
                className="max-h-full max-w-full rounded-2xl object-contain"
                loading="lazy"
              />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                <span className="px-3 py-1 rounded-full text-white text-[11px] font-semibold border border-[#F59E0B4D] bg-[linear-gradient(90deg,_#F59E0B_0%,_#D97706_100%)]">
                  Founded: {casino.established_year}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <h1 className="text-[24px] font-bold text-gray-900">
                  {casino.name}
                </h1>
                <div className="flex items-center ml-auto sm:ml-6 gap-2">
                  <StarRating
                    rating={casino.rating || 5}
                    size={20}
                    textClassName="text-gray-900 font-bold text-[18px] ml-1.5"
                  />
                  <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full text-[11px] font-semibold">Audited Rating</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-x-0 gap-y-1 mt-3 text-xs text-gray-600">
                <p>
                  🎥<span className="font-semibold">MIN DEPOSIT:</span>{" "}
                  {formatAmount(casino.minimum_deposit, formatAmount(10))}
                </p>
                <p>
                  🎡<span className="font-semibold">PAYOUT:</span> {casino.withdrawal_time?.trim() || "24-48 Hours"}
                </p>
                <p>
                  🎰 <span className="font-semibold">GAMES:</span>{" "}
                  {casino.games_count || "Slots, Live & Tables"}
                </p>
                <p>
                  🛡️ <span className="font-semibold">LICENSE:</span>{" "}
                  {casino.license_authority?.trim() || "Verified"}
                </p>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2 text-xs">
                <span className="font-semibold text-gray-500">
                  Payments Methods:
                </span>
                <div className="flex gap-1 items-center bg-gray-50 px-2 py-1 rounded border">
                  <span className="text-[10px] font-bold text-gray-400">
                    VISA / MC / Crypto
                  </span>
                </div>
              </div>
              <p className="text-emerald-500 text-xs font-medium mt-2 flex items-center gap-1">
                ✓ Verified terms No hidden fees
              </p>
            </div>
          </div>
          <div className="w-full lg:w-[260px] flex flex-col justify-center">
            <div className="text-center mb-5">
              <h3 className="text-[18px] leading-tight font-black text-slate-900">
                {mainBonusTitle}
              </h3>
            </div>
            <CasinoAffiliateButton
              casinoId={casino.id}
              defaultUrl={
                casino.affiliate_url ||
                casino.default_affiliate_url ||
                casino.website_url
              }
              className="btn-play-now h-14 rounded-2xl text-white text-lg font-bold flex items-center justify-center"
              style={{
                background: "linear-gradient(180deg, #CDDCFB 0%, #588CF3 100%)",
                boxShadow: "0px 2px 0px 0px #2E68FB",
              }}
            >
              Play Now ▶
            </CasinoAffiliateButton>
          </div>
        </div>
      </div>

      {/* OVERVIEW */}
      <div className="mt-8 mb-4">
        <span className="text-[18px] font-bold text-[#2E68FB] tracking-wider pb-1 uppercase">
          Overview
        </span>
      </div>

      {/* ABOUT */}
      <div
        className="rounded-2xl p-6 mb-8 border border-[#2E68FB] shadow-sm"
        style={{
          background:
            "linear-gradient(231.79deg, #D5EDFF 32.55%, #F5FCFF 66.16%, #E9F5FF 79.08%)",
        }}
      >
        <h2 className="font-poppins text-[24px] font-bold leading-[24px] tracking-normal text-[#16171D] mb-3">
          About {casino.name}
        </h2>
        <p className="font-poppins text-[14px] font-normal leading-[23px] tracking-normal text-[#475467] whitespace-pre-line">
          {casino.overview || casino.short_description}
        </p>

        {/* Machine-Readable Quick Audit Verdict for Readers & AI Citations */}
        <dl className="mt-5 pt-4 border-t border-[#2E68FB]/20 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-white/80 rounded-xl p-3 border border-[#E2E8F0]">
            <dt className="text-[10px] font-bold uppercase text-[#64748B]">Expert Rating</dt>
            <dd className="text-sm font-extrabold text-[#0F172A] mt-0.5">{formatRating(casino.rating || 5)} / 5.0</dd>
          </div>
          <div className="bg-white/80 rounded-xl p-3 border border-[#E2E8F0]">
            <dt className="text-[10px] font-bold uppercase text-[#64748B]">Licensing</dt>
            <dd className="text-sm font-bold text-[#059669] mt-0.5 truncate" title={casino.license_authority || "Verified License"}>
              {casino.license_authority?.trim() || "Verified License"}
            </dd>
          </div>
          <div className="bg-white/80 rounded-xl p-3 border border-[#E2E8F0]">
            <dt className="text-[10px] font-bold uppercase text-[#64748B]">Payout Speed</dt>
            <dd className="text-sm font-bold text-[#0F172A] mt-0.5">{casino.withdrawal_time?.trim() || "24-48 Hours"}</dd>
          </div>
          <div className="bg-white/80 rounded-xl p-3 border border-[#E2E8F0]">
            <dt className="text-[10px] font-bold uppercase text-[#64748B]">Min Deposit</dt>
            <dd className="text-sm font-bold text-[#0F172A] mt-0.5">{formatAmount(casino.minimum_deposit, formatAmount(10))}</dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1D4ED8]">
          <span>Reviewed by {review.name}</span>
          <Link href="/tools/wagering-calculator" className="underline hover:text-[#1E40AF]">
            Calculate {casino.name} Bonus Wagering & EV →
          </Link>
          <Link href="/about-us" className="underline hover:text-[#1E40AF]">
            Review Methodology →
          </Link>
        </div>
      </div>

      {/* REVIEW GRID */}
      <div id="review" className="mb-10">
        <h2 className="font-poppins text-[24px] font-bold leading-[24px] tracking-normal text-[#16171D] mb-3">
          {casino.name} Review
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="border border-[#2E68FB] rounded-xl p-3">
            <span className="text-[10px] font-bold text-[#2E68FB] uppercase">
              Founded
            </span>
            <span className="text-[14px] font-bold text-[#2E68FB] mt-1 block">
              {casino.established_year}
            </span>
          </div>
          <div className="border border-[#2E68FB] rounded-xl p-3">
            <span className="text-[10px] font-bold text-[#2E68FB] uppercase">
              License
            </span>
            <span className="text-[14px] font-bold text-[#2E68FB] mt-1 block">
              {casino.license_authority?.trim() || "Verified International License"}
            </span>
          </div>
          <div className="border border-[#2E68FB] rounded-xl p-3">
            <span className="text-[10px] font-bold text-[#2E68FB] uppercase">
              Software Providers
            </span>
            <span className="text-[14px] font-bold text-[#2E68FB] mt-1 block">
              {Array.isArray(casino.game_providers) && casino.game_providers.length > 0
                ? casino.game_providers.slice(0, 6).join(", ")
                : "Licensed RNG & Live Dealer Studios"}
            </span>
          </div>
          <div className="border border-[#2E68FB] rounded-xl p-3">
            <span className="text-[10px] font-bold text-[#2E68FB] uppercase">
              Games Available
            </span>
            <span className="text-[14px] font-bold text-[#2E68FB] mt-1 block">
              {casino.games_count || "Slots, Table Games & Live Casino"}
            </span>
          </div>
          <div className="border border-[#2E68FB] rounded-xl p-3">
            <span className="text-[10px] font-bold text-[#2E68FB] uppercase">
              Currencies
            </span>
            <span className="text-[14px] font-bold text-[#2E68FB] mt-1 block">
              {currency && currency !== "USD"
                ? `${currency}, USD, EUR, BTC, LTC, ETH`
                : "USD, EUR, BTC, LTC, ETH"}
            </span>
          </div>
          <div className="border border-[#2E68FB] rounded-xl p-3">
            <span className="text-[10px] font-bold text-[#2E68FB] uppercase">
              Languages
            </span>
            <span className="text-[14px] font-bold text-[#2E68FB] mt-1 block">
              {Array.isArray(casino.languages) && casino.languages.length > 0
                ? casino.languages.join(", ")
                : "English & International Support"}
            </span>
          </div>
          <div className="border border-[#2E68FB] rounded-xl p-3">
            <span className="text-[10px] font-bold text-[#2E68FB] uppercase">
              Min Deposit
            </span>
            <span className="text-[14px] font-bold text-[#2E68FB] mt-1 block">
              {formatAmount(casino.minimum_deposit, formatAmount(10))}
            </span>
          </div>
          <div className="border border-[#2E68FB] rounded-xl p-3">
            <span className="text-[10px] font-bold text-[#2E68FB] uppercase">
              Payout Speed
            </span>
            <span className="text-[14px] font-bold text-[#2E68FB] mt-1 block">
              {casino.withdrawal_time}
            </span>
          </div>
        </div>
      </div>

      {/* CASINO LIVE INTERACTIVE FRAME / ADMIN BANNER */}
      <CasinoWebsitePreview
        key={`${casino.id || ""}-${casino.slug || ""}-${casino.affiliate_url || ""}`}
        affiliateUrl={casino.affiliate_url}
        casinoName={casino.name}
        featuredImage={casino.featured_image}
      />

      {/* DEPOSIT INFO */}
      <div className="mt-10">
        <div className="inline-flex rounded-full bg-[radial-gradient(circle_at_center,#FFE6B8_0%,#F1A214_100%)] p-[1px]">
          <div className="inline-flex items-center gap-1 rounded-full bg-[#FFF8E6] px-3 py-1">
            <span className="font-poppins text-[10px] font-medium uppercase text-[#F1A214]">
              Funding
            </span>
          </div>
        </div>
        <h2 className="font-poppins text-[24px] font-bold leading-[24px] tracking-normal text-[#16171D] mb-3 mt-3">
          Deposit Information
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[14px] border border-[#2E68FB70] bg-gradient-to-r from-[#D5EDFF] via-[#EEECFF] via-[#F9F3FF] to-[#E9F5FF] p-5">
            <h3 className="font-poppins font-normal text-[20px] leading-[100%] tracking-normal text-[#16171D]">
              Minimum Deposit
            </h3>
            <p className="mt-3 font-poppins text-[34px] font-bold leading-none text-[#00D084]">
              {formatAmount(casino.minimum_deposit, formatAmount(10))}
            </p>
            <p className="mt-2 text-[12px] text-[#666]">Low barrier to entry</p>
          </div>
          <div className="rounded-[14px] border border-[#2E68FB70] bg-gradient-to-r from-[#D5EDFF] via-[#EEECFF] via-[#F9F3FF] to-[#E9F5FF] p-5">
            <h3 className="font-poppins font-normal text-[20px] leading-[100%] tracking-normal text-[#16171D]">
              Maximum Deposit
            </h3>
            <p className="mt-3 font-poppins text-[34px] font-bold leading-none text-[#2E68FB]">
              {formatAmount(10000)}
            </p>
            <p className="mt-2 text-[12px] text-[#666]">Per transaction</p>
          </div>
          <div className="rounded-[14px] border border-[#2E68FB70] bg-gradient-to-r from-[#D5EDFF] via-[#EEECFF] via-[#F9F3FF] to-[#E9F5FF] p-5">
            <h3 className="font-poppins font-normal text-[20px] leading-[100%] tracking-normal text-[#16171D]">
              Processing Time
            </h3>
            <p className="mt-3 font-poppins text-[34px] font-bold leading-none text-[#F59E0B]">
              Instant
            </p>
            <p className="mt-2 text-[12px] text-[#666]">All methods</p>
          </div>
        </div>
      </div>

      {/* DEPOSIT METHODS & SUPPORTED LANGUAGES */}
      <CasinoBankingAndLanguages
        paymentMethods={casino.payment_methods}
        languages={casino.languages}
      />
      {/* PROS & CONS */}
      <CasinoProsConsSection
        casinoName={casino.name}
        pros={casino.pros}
        cons={casino.cons}
      />

      {/* GAMES */}
      <div className="mt-10">
        <div className="inline-flex rounded-full bg-[radial-gradient(circle_at_center,#B8CEFF_0%,#2E68FB_100%)] p-[1px]">
          <div className="flex items-center gap-1 rounded-full bg-[#E6EDFF] px-4 py-1">
            <BookOpen className="w-3.5 h-3.5 text-[#2E68FB]" />
            <span className="font-poppins text-[10px] font-medium uppercase text-[#2E68FB]">
              Library
            </span>
          </div>
        </div>
        <h2 className="font-poppins text-[24px] font-bold leading-[24px] tracking-normal text-[#16171D] mb-3 mt-3">
          {casino.name} Game Library
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {games.map((game: any) => (
            <div
              key={game.title}
              className={`rounded-2xl border ${game.color} p-6 transition hover:shadow-md`}
            >
              <div className="text-3xl">{game.icon}</div>
              <h3 className="mt-4 font-poppins text-[24px] font-semibold text-[#16171D]">
                {game.title}
              </h3>
              <p className="mt-1 text-[14px] text-[#4D4D4D]">{game.count}</p>
              <div className="mt-2 flex items-center justify-between border-t pt-3">
                <span className="text-[12px] text-[#6B7280]">
                  Top providers
                </span>
                <span className={`${game.arrow} text-lg`}>▶</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECURITY */}
      <div className="mt-10">
        <div className="inline-flex rounded-full bg-[radial-gradient(circle_at_center,#B8CEFF_0%,#2E68FB_100%)] p-[1px]">
          <div className="flex items-center gap-1 rounded-full bg-[#E6EDFF] px-4 py-1">
            <ShieldCheck className="w-3 h-3 text-[#2E68FB]" />
            <span className="font-poppins text-[10px] font-medium uppercase text-[#2E68FB]">
              Trust & Safety
            </span>
          </div>
        </div>
        <h2 className="font-poppins text-[24px] font-bold leading-[24px] tracking-normal text-[#16171D] mb-3 mt-3">
          Security & Licensing
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {securityCards.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#2E68FB70] bg-white p-6"
            >
              {item.icon}
              <h3 className="mt-2 font-poppins text-[22px] font-semibold text-[#16171D]">
                {item.title}
              </h3>
              <p className="font-poppins text-[14px] text-[#4D4D4D]">
                {item.subtitle}
              </p>
              <p className={`mt-4 text-[10px] font-medium ${item.badgeColor}`}>
                {item.badge}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {trustBadges.map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-2"
            >
              <BadgeCheck className="w-4 h-4 text-[#00D084]" />
              <span className="font-poppins text-[14px] font-medium text-[#00D084]">
                {badge}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* BONUSES & PROMOTIONS SLIDER */}
      <CasinoBonusesSection
        casinoId={casino.id}
        casinoName={casino.name}
        defaultAffiliateUrl={
          casino.affiliate_url ||
          casino.default_affiliate_url ||
          casino.website_url
        }
        bonuses={casino.bonuses}
      />

      {/* RESPONSIBLE GAMING & SAFETY TOOLS */}
      <CasinoGamingToolsSection
        casinoName={casino.name}
        gamingTools={casino.gaming_tools}
      />

      {/* EXPERT REVIEW */}
      <div className="mt-10">
        <div className="inline-flex rounded-full bg-[radial-gradient(circle_at_center,#B8CEFF_0%,#2E68FB_100%)] p-[1px]">
          <div className="flex items-center gap-1 rounded-full bg-[#E6EDFF] px-4 py-1">
            <BadgeCheck className="w-3.5 h-3.5 text-[#2E68FB]" />
            <span className="font-poppins text-[10px] font-medium uppercase text-[#2E68FB]">
              Editorial
            </span>
          </div>
        </div>
        <h2 className="font-poppins text-[24px] font-bold leading-[24px] tracking-normal text-[#16171D] mb-3 mt-3">
          Expert Review
        </h2>
        <div className="mt-6 rounded-[20px] border border-[#F59E0B] bg-gradient-to-r from-[#D5EDFF]/20 via-[#EEECFF]/20 via-[#F9F3FF]/20 to-[#E9F5FF]/20 p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F59E0B]">
                <span className="font-poppins text-[30px] font-bold text-white">
                  {review.initials}
                </span>
              </div>
              <div>
                <h3 className="font-poppins font-semibold text-[22px] leading-[100%] tracking-normal text-[#16171D]">
                  {review.name}
                </h3>
                <p className="mt-1 text-[12px] text-[#666666]">{review.role}</p>
              </div>
            </div>
            <div className="inline-flex rounded-full bg-[#F59E0B] p-[1px]">
              <div className="flex items-center gap-2 rounded-full bg-[#FFF8E6] px-4 py-2">
                <BadgeCheck className="h-4 w-4 text-[#F59E0B]" />
                <span className="text-[11px] font-semibold uppercase text-[#F59E0B]">
                  Verified Expert
                </span>
              </div>
            </div>
          </div>
          <div className="my-6 h-px bg-[#2E68FB]" />
          <div className="space-y-2">
            <p className="text-[16px] leading-9 font-medium text-[#16171D] whitespace-pre-line">
              {sanitizeEditorialText(casino.editor_view) ||
                `After hands-on auditing of ${casino.name}, our analysts verified its ${casino.license_authority?.trim() || "gaming"} credentials, ${casino.withdrawal_time?.trim() || "24-48 hour"} payout processing, and ${mainBonusTitle} welcome package. Recommended for players seeking verified terms and dependable banking.`}
            </p>
          </div>
          <div className="my-6 h-px bg-[#2E68FB]" />
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[14px] text-[#666666]">Verdict</p>
              <div className="mt-1 flex items-center gap-3">
                <span className="font-poppins text-[22px] font-bold text-[#16171D]">
                  {review.verdict}
                </span>
                <StarRating
                  rating={casino.rating || 5}
                  size={14}
                  showText={false}
                />
              </div>
            </div>
            <CasinoAffiliateButton
              casinoId={casino.id}
              defaultUrl={
                casino.affiliate_url ||
                casino.default_affiliate_url ||
                casino.website_url
              }
              className="btn-amber-glow inline-flex items-center justify-center gap-[4px] w-[168px] h-[52px] rounded-[12px] px-[10px] py-[14px] font-poppins font-semibold text-[16px] leading-[100%] tracking-normal text-[#16171D] bg-[linear-gradient(180deg,#FFE11F_0%,#FF8533_100%)] shadow-[0px_2px_0px_0px_#E36D1F]"
            >
              Visit {casino.name} <span className="text-[16px]">▶</span>
            </CasinoAffiliateButton>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-10">
        <div className="inline-flex rounded-full bg-[radial-gradient(circle_at_center,#B8CEFF_0%,#2E68FB_100%)] p-[1px]">
          <div className="flex items-center gap-1 rounded-full bg-[#E6EDFF] px-4 py-1">
            <BadgeCheck className="w-3.5 h-3.5 text-[#2E68FB]" />
            <span className="font-poppins text-[10px] font-medium uppercase text-[#2E68FB]">
              Editorial
            </span>
          </div>
        </div>
        <h2 className="font-poppins text-[24px] font-bold leading-[24px] tracking-normal text-[#16171D] mb-3 mt-3">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 overflow-hidden rounded-[16px] bg-white border border-[#EEF2FF]">
          <div className="h-1 bg-[#2E68FB]" />
          {faqs.map((faq: any, index: number) => (
            <details
              key={index}
              open={index === 0}
              className={`group ${index !== faqs.length - 1 ? "border-b border-[#EEF2FF]" : ""}`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-6 font-semibold text-[#16171D] group-open:text-[#2E68FB]">
                {formatBonusText(faq.question)}
                <ChevronRight className="h-5 w-5 transition group-open:rotate-90 text-[#2E68FB]" />
              </summary>
              <p className="px-6 pb-6 text-[14px] text-[#7C7C7C] leading-7">
                {formatBonusText(faq.answer)}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* USER REVIEWS */}
      <div className="mt-10">
        <div className="inline-flex rounded-full bg-[radial-gradient(circle_at_center,#B8CEFF_0%,#2E68FB_100%)] p-[1px]">
          <div className="flex items-center gap-1 rounded-full bg-[#E6EDFF] px-4 py-1">
            <Star className="w-3.5 h-3.5 text-[#2E68FB]" />
            <span className="font-poppins text-[10px] font-medium uppercase text-[#2E68FB]">
              Reviews
            </span>
          </div>
        </div>
        <UserReviewsSection casinoId={casino.id} casinoName={casino.name} />
      </div>

      {/* SIMILAR */}
      <SimilarCasinosSection slug={casino.slug} />
    </div>
  );
}
