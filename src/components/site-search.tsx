"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ExternalLink, Search, X } from "lucide-react";
import { searchSite } from "@/lib/site-search";

export function SiteSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    function handleOutsideClick(event: MouseEvent) {
      if (!panelRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    window.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  const results = query.trim() ? searchSite(query) : [];

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="site-search-panel"
        onClick={() => setIsOpen((currentState) => !currentState)}
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <Search className="h-4 w-4" />
        Search
      </button>

      {isOpen ? (
        <div
          id="site-search-panel"
          className="absolute right-0 top-[calc(100%+0.65rem)] z-50 w-[min(92vw,26rem)] overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.16)]"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-2.5">
            <Search className="h-4 w-4 text-slate-400" />
            <label htmlFor="site-search-input" className="sr-only">
              Search pages, tasks, and BOCRA resources
            </label>
            <input
              ref={inputRef}
              id="site-search-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search documents, projects, complaints, equipment..."
              className="h-10 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[22rem] overflow-y-auto p-3">
            {query.trim() ? (
              results.length ? (
                <div className="space-y-2">
                  {results.map((result) => (
                    <Link
                      key={`${result.category}-${result.title}`}
                      href={result.href}
                      target={result.external ? "_blank" : undefined}
                      rel={result.external ? "noreferrer" : undefined}
                      onClick={() => {
                        setIsOpen(false);
                        setQuery("");
                      }}
                      className="block rounded-[1rem] border border-slate-200 px-4 py-3 transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                            {result.category}
                          </p>
                          <h3 className="mt-1 text-sm font-semibold text-slate-900">
                            {result.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-slate-600">
                            {result.description}
                          </p>
                        </div>
                        {result.external ? (
                          <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                        ) : null}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="rounded-[1rem] border border-dashed border-slate-200 px-4 py-5 text-sm text-slate-500">
                  No close matches yet. Try searching for documents, projects, complaints, or type approval.
                </p>
              )
            ) : (
              <div className="rounded-[1rem] border border-dashed border-slate-200 px-4 py-5">
                <p className="text-sm font-medium text-slate-700">Popular searches</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Documents, projects, complaints, equipment approval, consumer protection.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
