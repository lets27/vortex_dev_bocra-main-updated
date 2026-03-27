import { siteSearchItems, type SearchItem } from "@/lib/data";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "for",
  "of",
  "the",
  "to",
  "in",
  "on",
  "with",
]);

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(value: string) {
  return normalize(value)
    .split(" ")
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

export type SearchResult = SearchItem & {
  score: number;
};


export function searchSite(query: string, limit = 6): SearchResult[] {
  const normalizedQuery = normalize(query);
  const tokens = tokenize(query);

  if (!normalizedQuery) {
    return [];
  }

  return siteSearchItems
    .map((item) => {
      const haystack = normalize(
        [item.title, item.description, item.category, ...item.keywords].join(" ")
      );

      let score = 0;

      if (normalize(item.title) === normalizedQuery) {
        score += 120;
      }

      if (normalize(item.title).includes(normalizedQuery)) {
        score += 60;
      }

      if (haystack.includes(normalizedQuery)) {
        score += 30;
      }

      for (const token of tokens) {
        if (normalize(item.title).includes(token)) {
          score += 14;
        }

        if (item.keywords.some((keyword) => normalize(keyword).includes(token))) {
          score += 12;
        }

        if (normalize(item.description).includes(token)) {
          score += 6;
        }
      }

      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, limit);
}
