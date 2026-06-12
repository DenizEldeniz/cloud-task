import { config } from "./config.js";
import { categories, normalizeCategories } from "./categories.js";
import { sampleArticles } from "./sampleArticles.js";

const categoryById = new Map(categories.map((category) => [category.id, category]));

function mapNewsApiArticle(article, categoryId, index) {
  return {
    id: `${categoryId}-${article.url || article.title || index}`,
    category: categoryId,
    title: article.title || "Başlık bulunamadı",
    description: article.description || article.content || "Bu haber için kısa açıklama bulunmuyor.",
    source: article.source?.name || "NewsAPI",
    author: article.author || "",
    url: article.url,
    imageUrl: article.urlToImage || "",
    publishedAt: article.publishedAt || new Date().toISOString()
  };
}

function filterSampleArticles(selectedCategories, query, pageSize) {
  const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");

  return sampleArticles
    .filter((article) => selectedCategories.includes(article.category))
    .filter((article) => {
      if (!normalizedQuery) {
        return true;
      }

      return `${article.title} ${article.description} ${article.source}`
        .toLocaleLowerCase("tr-TR")
        .includes(normalizedQuery);
    })
    .sort((first, second) => new Date(second.publishedAt) - new Date(first.publishedAt))
    .slice(0, pageSize);
}

async function fetchCategory(categoryId, query, pageSize) {
  const category = categoryById.get(categoryId);
  const url = new URL("https://newsapi.org/v2/top-headlines");

  url.searchParams.set("apiKey", config.newsApiKey);
  url.searchParams.set("country", config.newsCountry);
  url.searchParams.set("category", category.apiCategory);
  url.searchParams.set("pageSize", String(pageSize));

  if (query) {
    url.searchParams.set("q", query);
  }

  const response = await fetch(url, {
    headers: {
      "User-Agent": "DenizHaber/1.0"
    }
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`NewsAPI request failed: ${response.status} ${message}`);
  }

  const payload = await response.json();
  return (payload.articles || []).map((article, index) =>
    mapNewsApiArticle(article, categoryId, index)
  );
}

export async function getNews({ categories: requestedCategories, query = "", pageSize = 18 }) {
  const selectedCategories = normalizeCategories(requestedCategories);
  const normalizedPageSize = Math.min(Math.max(Number(pageSize) || 18, 1), 30);
  const normalizedQuery = String(query || "").trim();

  if (!config.newsApiKey) {
    return {
      provider: "demo",
      articles: filterSampleArticles(selectedCategories, normalizedQuery, normalizedPageSize),
      message: "Canlı haber akışına şu anda ulaşılamıyor; editör seçkisi gösteriliyor."
    };
  }

  try {
    const perCategory = Math.max(3, Math.ceil(normalizedPageSize / selectedCategories.length));
    const results = await Promise.all(
      selectedCategories.map((categoryId) => fetchCategory(categoryId, normalizedQuery, perCategory))
    );

    const seen = new Set();
    const articles = results
      .flat()
      .filter((article) => {
        const key = article.url || article.title;
        if (seen.has(key)) {
          return false;
        }

        seen.add(key);
        return true;
      })
      .sort((first, second) => new Date(second.publishedAt) - new Date(first.publishedAt))
      .slice(0, normalizedPageSize);

    return { provider: "newsapi", articles };
  } catch (error) {
    return {
      provider: "demo",
      articles: filterSampleArticles(selectedCategories, normalizedQuery, normalizedPageSize),
      message: "Canlı haber akışına şu anda ulaşılamıyor; editör seçkisi gösteriliyor.",
      detail: process.env.NODE_ENV === "production" ? undefined : error.message
    };
  }
}
