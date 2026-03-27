"use client";

import { useState, type FocusEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { LegislationDocument } from "@/lib/data";
import { cn } from "@/lib/utils";

type LegislationDocumentCardProps = {
  document: LegislationDocument;
  compact?: boolean;
  showMetadataOverlay?: boolean;
};

export function LegislationDocumentCard({
  document,
  compact = false,
  showMetadataOverlay = true,
}: LegislationDocumentCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);

  const isMetadataOpen = showMetadataOverlay && (isHovered || isPinned || isFocusWithin);

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const nextFocusTarget = event.relatedTarget as Node | null;

    if (!event.currentTarget.contains(nextFocusTarget)) {
      setIsFocusWithin(false);
    }
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPinned(false);
      }}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={handleBlur}
    >
      <Card className="flex h-full flex-col overflow-hidden border-slate-200/80 bg-white/95 shadow-[0_12px_34px_rgba(15,23,42,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_48px_rgba(37,99,235,0.12)]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />

        <CardHeader className={cn("gap-3.5 pb-3.5", compact && "p-4 pb-3.5")}>
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-blue-700">
                <FileText className="h-3.5 w-3.5" />
                {document.categoryLabel}
              </span>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                {document.documentType}
              </p>
            </div>

            {showMetadataOverlay ? (
              <button
                type="button"
                onClick={() => setIsPinned((currentValue) => !currentValue)}
                aria-expanded={isMetadataOpen}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-700 transition hover:border-blue-200 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Details
              </button>
            ) : null}
          </div>

          <div className="space-y-3">
            <CardTitle className={cn("text-base leading-tight", compact && "text-[0.95rem]")}>
              {document.title}
            </CardTitle>
            <CardDescription className="line-clamp-3 text-sm leading-6 text-slate-600">
              {document.summary}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className={cn("pb-3 pt-0", compact && "px-4 pb-3")}>
          <p className="line-clamp-1 text-xs text-slate-500">{document.fileName}</p>
        </CardContent>

        <CardFooter
          className={cn(
            "mt-auto items-center justify-between gap-3 border-t border-slate-100 pt-3.5",
            compact && "px-4 pb-4"
          )}
        >
          <p className="text-xs leading-6 text-slate-500">
            {showMetadataOverlay
              ? "Hover or tap details to preview the document metadata."
              : "Open the BOCRA source file directly from this result card."}
          </p>
          <Link
            href={document.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-950 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Open PDF
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </CardFooter>
      </Card>

      <AnimatePresence>
        {isMetadataOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mt-4 md:pointer-events-none md:absolute md:bottom-4 md:left-4 md:right-4 md:z-20 md:mt-0"
          >
            <div className="rounded-[1.25rem] border border-blue-100 bg-white/95 p-4 shadow-[0_20px_55px_rgba(15,23,42,0.15)] backdrop-blur md:pointer-events-auto">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                <Sparkles className="h-4 w-4" />
                Document Details
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                {document.metadata.map((detail) => (
                  <li key={detail} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
