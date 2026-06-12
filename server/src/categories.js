export const categories = [
  { id: "technology", label: "Teknoloji", apiCategory: "technology" },
  { id: "sports", label: "Spor", apiCategory: "sports" },
  { id: "business", label: "Ekonomi", apiCategory: "business" },
  { id: "health", label: "Sağlık", apiCategory: "health" },
  { id: "science", label: "Bilim", apiCategory: "science" },
  { id: "entertainment", label: "Eğlence", apiCategory: "entertainment" }
];

export const defaultCategoryIds = [
  "technology",
  "sports",
  "business",
  "health",
  "science",
  "entertainment"
];

export function normalizeCategories(input) {
  const allowed = new Set(categories.map((category) => category.id));
  const values = Array.isArray(input)
    ? input
    : String(input || "")
        .split(",")
        .map((value) => value.trim());

  const normalized = values.filter((value) => allowed.has(value));
  return normalized.length ? [...new Set(normalized)] : defaultCategoryIds;
}
