import { API_CONFIG } from "@/config/api.config";

export async function getNewsBySlug(slug: string) {
  try {
    const baseUrl = API_CONFIG.baseURL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

    // 1. Try direct slug endpoint
    try {
      const directRes = await fetch(`${baseUrl}/news/${encodeURIComponent(slug)}`, {
        cache: 'no-store',
      });
      if (directRes.ok) {
        const directData = await directRes.json();
        if (directData && (directData.id || directData.slug)) {
          return directData;
        }
      }
    } catch {
      // Direct endpoint failed, fall through to list search
    }

    // 2. Fallback to list search
    const res = await fetch(`${baseUrl}/news`, {
      next: { revalidate: 120 },
    });

    if (!res.ok) return null;
    const news = await res.json();
    if (Array.isArray(news)) {
      const article = news.find((item: any) => item.slug === slug);
      return article || null;
    }
    return null;
  } catch (error) {
    console.error("News fetch error", error);
    return null;
  }
}

export async function getAllNews() {
  try {
    const baseUrl = API_CONFIG.baseURL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    const res = await fetch(`${baseUrl}/news`, {
      next: { revalidate: 120 },
    });

    if (!res.ok) {
      return null;
    } else {
      const news = await res.json();
      return news;
    }
  } catch (error) {
    console.error("News fetch error", error);
    return null;
  }
}


function slimCasinoForList(casino: any) {
  if (!casino || typeof casino !== 'object') return casino;
  const {
    available_countries: _avail,
    overview: _overview,
    editor_view: _editorView,
    meta_title: _mt,
    meta_description: _md,
    meta_keywords: _mk,
    ...rest
  } = casino;
  return {
    ...rest,
    tags: Array.isArray(casino.tags)
      ? casino.tags.map((t: any) => ({
          tag_id: t.tag_id,
          tag: t.tag ? { id: t.tag.id, name: t.tag.name, slug: t.tag.slug } : undefined,
        }))
      : [],
    categories: Array.isArray(casino.categories)
      ? casino.categories.map((cat: any) => ({
          category_id: cat.category_id,
          category: cat.category ? { id: cat.category.id, name: cat.category.name, slug: cat.category.slug } : undefined,
        }))
      : [],
  };
}

export async function getAllCasinos() {
  try {
    const res = await fetch(`${API_CONFIG.baseURL}/casinos?slim=true`, {
      next: {
        revalidate: 300,
      },
    });

    if (!res.ok) {
      return null;
    } else {
      const casinos = await res.json();
      return Array.isArray(casinos) ? casinos.map(slimCasinoForList) : casinos;
    }
  } catch (error) {
    console.error("Casinos fetch error", error);
    return null;
  }
}

export async function getBettingCategoryBySlug(slug: string) {
  try {
    const baseUrl = API_CONFIG.baseURL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    const res = await fetch(
      `${baseUrl}/casinos/category/${slug}?slim=true`,
      {
        next: { revalidate: 60 },
      },
    );

    if (!res.ok) return null;

    const data = await res.json();
    if (data && Array.isArray(data.casinos)) {
      data.casinos = data.casinos.map(slimCasinoForList);
    }
    return data;
  } catch (error) {
    console.error("Failed to fetch betting category:", error);
    return null;
  }
}
export async function getCasinoCategoryBySlug(slug: string) {
  try {
    const baseUrl = API_CONFIG.baseURL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    const res = await fetch(
      `${baseUrl}/casinos/category/${slug}?slim=true`,
      {
        next: { revalidate: 60 },
      },
    );

    if (!res.ok) return null;

    const data = await res.json();
    if (data && Array.isArray(data.casinos)) {
      data.casinos = data.casinos.map(slimCasinoForList);
    }
    return data;
  } catch (error) {
    console.error("Failed to fetch casino category:", error);
    return null;
  }
}

export async function getAllCategories() {
  try {
    const baseUrl = API_CONFIG.baseURL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    const res = await fetch(`${baseUrl}/categories`, {
      cache: 'no-store',
    });

    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("Categories fetch error", error);
    return [];
  }
}

export async function getAllGuides() {
  try {
    const baseUrl = API_CONFIG.baseURL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    const res = await fetch(`${baseUrl}/guides?status=published`, {
      next: {
        revalidate: 3600,
      },
    });

    if (!res.ok) return [];
    const data = await res.json();
    return data.guides || (Array.isArray(data) ? data : []);
  } catch (error) {
    console.error("Guides fetch error", error);
    return [];
  }
}


export async function getAllGames() {
  try {
    const baseUrl = API_CONFIG.baseURL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    const res = await fetch(`${baseUrl}/games`, {
      next: {
        revalidate: 3600,
      },
    });

    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : (data?.games || []);
  } catch (error) {
    console.error("Games fetch error", error);
    return [];
  }
}

export async function getAllCasinosUncached() {
  try {
    const res = await fetch(`${API_CONFIG.baseURL}/casinos?slim=true`, {
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : (data?.casinos || []);
  } catch (error) {
    console.error("Uncached casinos fetch error", error);
    return [];
  }
}
