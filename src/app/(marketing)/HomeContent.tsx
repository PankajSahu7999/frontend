'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Hero } from "@/components/sections/Hero";
import CasinoFilter, { AdvancedFilterState } from "@/components/sections/CasinoFilter";
import NewCasinoSection from "@/components/sections/NewCasino";
import CategorySection from "@/components/sections/CategorySection";
import { useAppDispatch, useCasinos } from "@/hooks/useRedux";
import { filterCasinosByTags, filterCasinosAdvanced, setInitialCasinos } from "@/store/slices/casinoSlice";
import { setInitialNews } from "@/store/slices/newsSlice";

// Defer below-the-fold sections for code-splitting while preserving SSR HTML for SEO
const TrustEvidenceStrip = dynamic(() => import("@/components/sections/TrustEvidenceStrip"), { ssr: true });
const ExploreCasinoSection = dynamic(() => import("@/components/sections/ExploreCasino"), { ssr: true });
const CompareByNeedSection = dynamic(() => import("@/components/sections/CompareByNeedSection"), { ssr: true });
const PopularCasinoSection = dynamic(() => import("@/components/sections/PopularCasinoSection"), { ssr: true });
const CasinoShowsSection = dynamic(() => import("@/components/sections/CasinoShowsSection"), { ssr: true });
const CountryLegalSection = dynamic(() => import("@/components/sections/CountryLegalSection"), { ssr: true });
const SpinRallySection = dynamic(() => import("@/components/sections/SpinRallySection"), { ssr: true });
const BonuesSection2 = dynamic(() => import("@/components/sections/BonusSection2").then(m => m.BonuesSection2), { ssr: true });
const AllCasinoSection = dynamic(() => import("@/components/sections/AllCasinoSection"), { ssr: true });
const NewsCarousel = dynamic(() => import("@/components/sections/NewsCarousel").then(m => m.NewsCarousel), { ssr: true });
const TrendingReviewsSection = dynamic(() => import("@/components/sections/TrendingReviewsSection"), { ssr: true });
const HomeSEOSection = dynamic(() => import("@/components/sections/HomeSEOSection").then(m => m.HomeSEOSection), { ssr: true });
const ResponsiblePlayBanner = dynamic(() => import("@/components/sections/ResponsiblePlayBanner"), { ssr: true });
const FAQSection = dynamic(() => import("@/components/sections/FAQSection").then(m => m.FAQSection), { ssr: true });
const TelegramSection = dynamic(() => import("@/components/sections/TelegramSection").then(m => m.TelegramSection), { ssr: true });

export default function HomeContent({
  initialCasinos = [],
  initialNews = [],
}: {
  initialCasinos?: any[];
  initialNews?: any[];
}) {
  const dispatch = useAppDispatch();
  const [hasFilter, setHasFilter] = useState(false);
  const { filteredCasinos, casinos: reduxCasinos } = useCasinos();

  useEffect(() => {
    if (initialCasinos.length > 0) {
      dispatch(setInitialCasinos(initialCasinos));
    }
    if (initialNews.length > 0) {
      dispatch(setInitialNews(initialNews));
    }
  }, [dispatch, initialCasinos, initialNews]);

  const activeCasinos = hasFilter
    ? filteredCasinos
    : (initialCasinos.length > 0 ? initialCasinos : (filteredCasinos.length > 0 ? filteredCasinos : reduxCasinos));

  const handleFilterChange = (selectedTagIds: string[]) => {
    setHasFilter(selectedTagIds.length > 0);
    dispatch(filterCasinosByTags(selectedTagIds));
  };

  const handleAdvancedFilterChange = (filters: AdvancedFilterState) => {
    setHasFilter(true);
    dispatch(filterCasinosAdvanced(filters));
  };

  return (
    <div className="overflow-x-hidden w-full">
      {/* 1. Hero with Verification-First proposition */}
      <Hero isHomepage={true} />

      {/* 2. Interactive Filter */}
      <CasinoFilter 
        onFilterChange={handleFilterChange} 
        onAdvancedFilterChange={handleAdvancedFilterChange}
      />

      {/* 3. New Casinos Carousel */}
      <NewCasinoSection casinos={activeCasinos} />

      {/* 4. Casino Categories Quick Chips */}
      <CategorySection />

      {/* 5. Trust & Evidence Strip */}
      <TrustEvidenceStrip />

      {/* 6. Explore Casinos Section */}
      <ExploreCasinoSection casinos={activeCasinos} />

      {/* 7. Compare by What Matters */}
      <CompareByNeedSection />

      {/* 8. Popular Casinos Carousel */}
      <PopularCasinoSection casinos={activeCasinos} />

      {/* 9. Live Casino Shows Section */}
      <CasinoShowsSection casinos={activeCasinos} />

      {/* 10. Jurisdiction & Local Rules */}
      <CountryLegalSection />

      {/* 11. Spin Rally Section */}
      <SpinRallySection casinos={activeCasinos} />

      {/* 12. Featured Bonuses Section */}
      <BonuesSection2 />

      {/* 13. All Casinos Directory List */}
      <AllCasinoSection casinos={activeCasinos} />
      
      {/* 14. Latest Industry News Carousel */}
      <NewsCarousel news={initialNews} />

      {/* 15. Trending & Most Popular Casino Reviews (SEO Internal Link Hub) */}
      <TrendingReviewsSection />

      {/* 16. Topical Authority Editorial Section */}
      <HomeSEOSection />

      {/* 17. Responsible Gaming Advisory Panel */}
      <ResponsiblePlayBanner />

      {/* 18. AEO-Optimized Frequently Asked Questions */}
      <FAQSection category="home" includeSchema={false} />

      {/* 19. Community Telegram Section */}
      <TelegramSection />
    </div>
  );
}
