import { bocraFaqItems, type FAQItem } from "@/lib/data";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "can",
  "do",
  "does",
  "for",
  "how",
  "i",
  "in",
  "is",
  "it",
  "me",
  "of",
  "on",
  "or",
  "the",
  "to",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
]);

const SUGGESTED_FAQ_IDS = [
  "complaints-contact-provider-first",
  "complaints-what-information-to-submit",
  "type-approval-which-equipment-needs-it",
  "consumer-rights-what-rights-does-bocra-highlight",
];

export type FAQSearchResult = FAQItem & {
  score: number;
  matchedTerms: string[];
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(value: string) {
  return Array.from(
    new Set(
      normalizeText(value)
        .split(" ")
        .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
    )
  );
}

function scoreFaqItem(item: FAQItem, query: string) {
  const normalizedQuery = normalizeText(query);
  const queryTokens = tokenize(query);

  if (!normalizedQuery) {
    return null;
  }

  const normalizedQuestion = normalizeText(item.question);
  const normalizedAnswer = normalizeText(item.answer);
  const normalizedCategory = normalizeText(item.category);
  const normalizedKeywords = item.keywords.map(normalizeText);
  const normalizedRelated = (item.relatedQuestions ?? []).map(normalizeText);

  let score = 0;
  const matchedTerms = new Set<string>();

  if (normalizedQuestion === normalizedQuery) {
    score += 180;
  }

  if (normalizedQuestion.includes(normalizedQuery)) {
    score += 90;
  }

  if (normalizedAnswer.includes(normalizedQuery)) {
    score += 30;
  }

  if (normalizedCategory.includes(normalizedQuery)) {
    score += 24;
  }

  for (const token of queryTokens) {
    let matched = false;

    if (normalizedQuestion.includes(token)) {
      score += 18;
      matched = true;
    }

    if (normalizedKeywords.some((keyword) => keyword.includes(token))) {
      score += 16;
      matched = true;
    }

    if (normalizedCategory.includes(token)) {
      score += 10;
      matched = true;
    }

    if (normalizedRelated.some((relatedQuestion) => relatedQuestion.includes(token))) {
      score += 8;
      matched = true;
    }

    if (normalizedAnswer.includes(token)) {
      score += 5;
      matched = true;
    }

    if (matched) {
      matchedTerms.add(token);
    }
  }

  if (score === 0) {
    return null;
  }

  return {
    ...item,
    score,
    matchedTerms: Array.from(matchedTerms),
  };
}

export function searchFaqs(query: string, limit = 3): FAQSearchResult[] {
  const queryTokens = tokenize(query);
  const minimumScore = queryTokens.length <= 1 ? 20 : 24;

  return bocraFaqItems
    .map((item, index) => ({ result: scoreFaqItem(item, query), index }))
    .filter(
      (
        entry
      ): entry is {
        result: FAQSearchResult;
        index: number;
      } => entry.result !== null
    )
    .filter(({ result }) => result.score >= minimumScore)
    .sort((left, right) => {
      if (right.result.score !== left.result.score) {
        return right.result.score - left.result.score;
      }

      if (right.result.matchedTerms.length !== left.result.matchedTerms.length) {
        return right.result.matchedTerms.length - left.result.matchedTerms.length;
      }

      return left.index - right.index;
    })
    .slice(0, limit)
    .map(({ result }) => result);
}

export function getSuggestedQuestions(limit = 4) {
  return SUGGESTED_FAQ_IDS.map((id) =>
    bocraFaqItems.find((item) => item.id === id)?.question
  )
    .filter((question): question is string => Boolean(question))
    .slice(0, limit);
}

export function getFaqByQuestion(question: string) {
  const normalizedQuestion = normalizeText(question);

  return bocraFaqItems.find(
    (item) => normalizeText(item.question) === normalizedQuestion
  );
}
