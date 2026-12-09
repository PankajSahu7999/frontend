import { NextResponse } from "next/server";
import { SITE } from "@/constants";
import { getAllCasinosUncached, getAllNews, getAllGuides, getAllGames } from "@/lib/seo/seoApi";

function escapeXML(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toAbsoluteUrl(baseUrl: string, img?: string | null): string | null {
  if (!img || typeof img !== "string") return null;
  const trimmed = img.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  if (trimmed.startsWith("/")) return `${baseUrl}${trimmed}`;
  return `${baseUrl}/${trimmed}`;
}

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [casinosData, newsData, guidesData, gamesData] = await Promise.all([
      getAllCasinosUncached().catch(() => []),
      getAllNews().catch(() => []),
      getAllGuides().catch(() => []),
      getAllGames().catch(() => []),
    ]);

    const casinos = Array.isArray(casinosData) ? casinosData : [];
    const news = Array.isArray(newsData) ? newsData : [];
    const guides = Array.isArray(guidesData) ? guidesData : [];
    const games = Array.isArray(gamesData) ? gamesData : [];

    const baseUrl = SITE.url.replace(/\/+$/, "");
    const urls: string[] = [];

    for (const casino of casinos) {
      if (!casino?.slug) continue;
      const slug = casino.slug.replace(/^\/+/, "");
      const images: string[] = [];

      const logoUrl = toAbsoluteUrl(baseUrl, casino.logo);
      if (logoUrl) {
        images.push(`
    <image:image>
      <image:loc>${escapeXML(logoUrl)}</image:loc>
      <image:title>${escapeXML(casino.name || "Casino")} Logo</image:title>
      <image:caption>${escapeXML(casino.name || "Casino")} official logo</image:caption>
    </image:image>`);
      }

      const heroUrl = toAbsoluteUrl(baseUrl, casino.featured_image || casino.screenshot);
      if (heroUrl && heroUrl !== logoUrl) {
        images.push(`
    <image:image>
      <image:loc>${escapeXML(heroUrl)}</image:loc>
      <image:title>${escapeXML(casino.name || "Casino")} Review</image:title>
      <image:caption>${escapeXML(casino.name || "Casino")} platform preview</image:caption>
    </image:image>`);
      }

      if (images.length > 0) {
        urls.push(`
  <url>
    <loc>${escapeXML(`${baseUrl}/casino/${slug}`)}</loc>${images.join("")}
  </url>`);
      }
    }

    for (const article of news) {
      if (!article?.slug) continue;
      const imgUrl = toAbsoluteUrl(baseUrl, article.featured_image);
      if (!imgUrl) continue;
      const slug = article.slug.replace(/^\/+/, "");
      urls.push(`
  <url>
    <loc>${escapeXML(`${baseUrl}/news/${slug}`)}</loc>
    <image:image>
      <image:loc>${escapeXML(imgUrl)}</image:loc>
      <image:title>${escapeXML(article.title || "Casino News")}</image:title>
      <image:caption>${escapeXML(article.title || "Casino News")}</image:caption>
    </image:image>
  </url>`);
    }

    for (const guide of guides) {
      if (!guide?.slug) continue;
      const imgUrl = toAbsoluteUrl(baseUrl, guide.featured_image || guide.cover_image);
      if (!imgUrl) continue;
      const slug = guide.slug.replace(/^\/+/, "");
      urls.push(`
  <url>
    <loc>${escapeXML(`${baseUrl}/guides/${slug}`)}</loc>
    <image:image>
      <image:loc>${escapeXML(imgUrl)}</image:loc>
      <image:title>${escapeXML(guide.title || "Gambling Guide")}</image:title>
      <image:caption>${escapeXML(guide.title || "Gambling Guide")}</image:caption>
    </image:image>
  </url>`);
    }

    for (const game of games) {
      if (!game?.slug) continue;
      const imgUrl = toAbsoluteUrl(baseUrl, game.thumbnail || game.hero_banner);
      if (!imgUrl) continue;
      const slug = game.slug.replace(/^\/+/, "");
      urls.push(`
  <url>
    <loc>${escapeXML(`${baseUrl}/games/${slug}`)}</loc>
    <image:image>
      <image:loc>${escapeXML(imgUrl)}</image:loc>
      <image:title>${escapeXML(game.title || "Casino Game")}</image:title>
      <image:caption>${escapeXML(game.title || "Casino Game")}</image:caption>
    </image:image>
  </url>`);
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join("")}
</urlset>`;

    return new NextResponse(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    console.error("Image sitemap generation failed:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
