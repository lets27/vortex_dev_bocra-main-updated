import Link from "next/link";
import { CalendarDays, ExternalLink, FileText } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { ProjectContextModal } from "@/components/project-context-modal";
import { SectionNav } from "@/components/section-nav";
import { projectSectionsData, tenderItemsData, tenderPageSections } from "@/lib/data";

export default function TendersPage() {
  return (
    <div className="bg-neutral-50">
      <PageIntro
        eyebrow="BOCRA Procurement"
        title="Tenders"
        description="A clearer BOCRA tender page for notices, adjudication decisions, and procurement updates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tenders" },
        ]}
       
      />

      <section className="px-6 py-16">
        <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionNav title="On This Page" items={tenderPageSections} />
          </div>

          <div className="space-y-8">
           

            <section id="tender-list" className="space-y-6">
              {tenderItemsData.map((tender) => (
                <article
                  key={tender.id}
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-4xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                          <FileText className="h-3.5 w-3.5" />
                          {tender.category}
                        </span>
                        <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                          <CalendarDays className="h-4 w-4" />
                          {tender.date}
                        </span>
                      </div>

                      <h2 className="mt-4 text-xl font-semibold leading-tight text-slate-900 md:text-2xl">
                        {tender.title}
                      </h2>
                    

                      {tender.documents?.length ? (
                        <div className="mt-5 rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                            Tender Documents
                          </p>
                          <div className="mt-3 flex flex-col gap-2.5">
                            {tender.documents.map((document) => (
                              <Link
                                key={document.href}
                                href={document.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
                              >
                                {document.label}
                                <ExternalLink className="h-4 w-4" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 flex-col gap-3 lg:w-64">
                      <Link
                        href={tender.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                      >
                        {tender.ctaLabel}
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <section id="next-steps" className="rounded-[1.5rem] border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
              <h2 className="text-2xl font-semibold">Related next steps</h2>
             
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <Link href="/documents-legislation" className="rounded-[1rem] border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                  <p className="text-sm font-semibold">Documents & Legislation</p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Continue to BOCRA&apos;s regulatory documents and featured reference materials.
                  </p>
                </Link>
                <Link href="/media/news-events" className="rounded-[1rem] border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                  <p className="text-sm font-semibold">News & Events</p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Review public notices and current announcements related to BOCRA activity.
                  </p>
                </Link>
                <ProjectContextModal
                  projects={projectSectionsData}
                  triggerClassName="h-full w-full !items-start !justify-start rounded-2xl border border-white/10 bg-white/5 p-5 text-left text-white hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:ring-white"
                  triggerContent={
                    <div>
                      <p className="text-sm font-semibold">Projects</p>
                      <p className="mt-2 text-sm leading-7 text-slate-300">
                        Open BOCRA&apos;s original project information in a centered modal without leaving the tender page.
                      </p>
                    </div>
                  }
                />
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
