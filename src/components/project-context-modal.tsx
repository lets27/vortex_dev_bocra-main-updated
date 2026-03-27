"use client";

import { type ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ExternalLink, FolderKanban, X } from "lucide-react";
import type { ProjectSection } from "@/lib/data";
import { cn } from "@/lib/utils";

type ProjectContextModalProps = {
  projects: ProjectSection[];
  triggerLabel?: string;
  triggerClassName?: string;
  triggerContent?: ReactNode;
};

export function ProjectContextModal({
  projects,
  triggerLabel = "Open Project Context",
  triggerClassName,
  triggerContent,
}: ProjectContextModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
          triggerClassName
        )}
      >
        {triggerContent ?? (
          <>
            <FolderKanban className="h-4 w-4" />
            {triggerLabel}
          </>
        )}
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_26px_90px_rgba(15,23,42,0.24)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
               

                <button
                  type="button"
                  aria-label="Close project context"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-y-auto px-5 py-5">
                <div className="space-y-5">
                  {projects.map((project) => (
                    <article
                      key={project.id}
                      className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5"
                    >
                      <div className="flex items-start gap-4">
                        <div className="rounded-2xl bg-white p-3 text-blue-700 shadow-sm">
                          <FolderKanban className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-slate-950">
                            {project.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-slate-600">
                            {project.summary}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                        <div className="space-y-3">
                          {project.details.map((detail) => (
                            <p key={detail} className="text-sm leading-6 text-slate-600">
                              {detail}
                            </p>
                          ))}
                        </div>

                        <div className="space-y-4">
                          {project.highlights?.length ? (
                            <div className="rounded-[1rem] border border-slate-200 bg-white p-4">
                              <h4 className="text-base font-semibold text-slate-900">Highlights</h4>
                              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                                {project.highlights.map((highlight) => (
                                  <li key={highlight}>- {highlight}</li>
                                ))}
                              </ul>
                            </div>
                          ) : null}

                          {project.relatedLinks?.length ? (
                            <div className="rounded-[1rem] border border-slate-200 bg-white p-4">
                              <h4 className="text-base font-semibold text-slate-900">
                                Related links
                              </h4>
                              <div className="mt-4 flex flex-col gap-3">
                                {project.relatedLinks.map((link) => (
                                  <Link
                                    key={link.label}
                                    href={link.href}
                                    target={link.external ? "_blank" : undefined}
                                    rel={link.external ? "noreferrer" : undefined}
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
                                  >
                                    {link.label}
                                    {link.external ? (
                                      <ExternalLink className="h-4 w-4" />
                                    ) : (
                                      <ArrowRight className="h-4 w-4" />
                                    )}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
