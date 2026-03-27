"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileSearch, Search, SlidersHorizontal, X } from "lucide-react";
import { DocumentsDisplay } from "@/components/documents-display";
import type { LegislationCategory, LegislationDocument } from "@/lib/data";
import { cn } from "@/lib/utils";

const STOP_WORDS = new Set(["a", "an", "and", "for", "of", "the", "to", "in", "on", "with"]);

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

function searchDocuments(query: string, documents: LegislationDocument[], limit = 5) {
  const normalizedQuery = normalize(query);
  const tokens = tokenize(query);

  if (!normalizedQuery) {
    return [];
  }

  return documents
    .map((document) => {
      const haystack = normalize(
        [
          document.title,
          document.summary,
          document.categoryLabel,
          document.documentType,
          document.fileName,
          ...document.metadata,
          ...document.keywords,
        ].join(" ")
      );

      let score = 0;

      if (normalize(document.title) === normalizedQuery) {
        score += 120;
      }

      if (normalize(document.title).includes(normalizedQuery)) {
        score += 60;
      }

      if (haystack.includes(normalizedQuery)) {
        score += 30;
      }

      for (const token of tokens) {
        if (normalize(document.title).includes(token)) {
          score += 14;
        }

        if (document.keywords.some((keyword) => normalize(keyword).includes(token))) {
          score += 12;
        }

        if (normalize(document.summary).includes(token)) {
          score += 6;
        }
      }

      return { document, score };
    })
    .filter((result) => result.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
    .map((result) => result.document);
}

type DocumentsBrowserProps = {
  categories: LegislationCategory[];
};

export function DocumentsBrowser({ categories }: DocumentsBrowserProps) {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id ?? "");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const activeCategory =
    categories.find((category) => category.id === activeCategoryId) ?? categories[0];
  const activeDocuments = activeCategory?.documents ?? [];
  const allDocuments = categories.flatMap((category) => category.documents);
  const searchResults = searchDocuments(searchQuery, allDocuments);

  useEffect(() => {
    if (!isSearchOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isSearchOpen]);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!searchQuery.trim()) {
      return;
    }

    setIsSearchOpen(true);
  }

  return (
    <>
      <section
        id="browse"
        className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
            Browse Categories
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">
            Start with the document group you need
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Acts, annual reports, guidelines, draft documents, and studies from
            BOCRA&apos;s public documents and legislation listing.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategoryId(category.id)}
              className={cn(
                "rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                activeCategory?.id === category.id
                  ? "border-blue-900 bg-blue-900 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-200 hover:text-blue-700"
              )}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <form
            onSubmit={handleSearchSubmit}
            className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              <Search className="h-4 w-4" />
              Search Documents
            </div>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search acts, reports, guidelines, studies..."
                className="h-11 flex-1 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <FileSearch className="h-4 w-4" />
                Find Document
              </button>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Search runs across the curated set of 25 BOCRA documents and opens
              the closest matches in a popup card view.
            </p>
          </form>

          <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              <SlidersHorizontal className="h-4 w-4" />
              Current Category
            </div>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">
              {activeCategory?.title ?? "Document Category"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {activeCategory?.description}
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-blue-700">
              5 curated BOCRA documents
            </p>
          </div>
        </div>
      </section>

      <section
        id="featured"
        className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
            Featured Documents
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">
            {activeCategory?.title ?? "Curated Documents"}
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            {activeCategory?.description}
          </p>
        </div>

        <div className="mt-6">
          <DocumentsDisplay documents={activeDocuments} compact />
        </div>
      </section>

      <AnimatePresence>
        {isSearchOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_26px_90px_rgba(15,23,42,0.24)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                    Search Results
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-950">
                    Results for &quot;{searchQuery.trim()}&quot;
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Direct BOCRA document files only.
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close search results"
                  onClick={() => setIsSearchOpen(false)}
                  className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-y-auto px-5 py-5">
                {searchResults.length ? (
                  <DocumentsDisplay
                    documents={searchResults}
                    compact
                    showMetadataOverlay={false}
                  />
                ) : (
                  <div className="rounded-[1.25rem] border border-dashed border-slate-200 px-6 py-8 text-center">
                    <p className="text-base font-semibold text-slate-900">
                      No matching document cards found
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Try a title, category, file name, or topic such as
                      cybersecurity, annual report, guidelines, or study.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
