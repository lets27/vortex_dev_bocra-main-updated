import Link from "next/link";
import { ExternalLink, Gavel } from "lucide-react";
import { DocumentsBrowser } from "@/components/documents-browser";
import { PageIntro } from "@/components/page-intro";
import { SectionNav } from "@/components/section-nav";
import {
  documentsPageSections,
  legislationCategoriesData,
  quickTaskLinks,
} from "@/lib/data";

export default function DocumentsLegislationPage() {
  return (
    <div className="bg-neutral-50">
      <PageIntro
        eyebrow="Regulatory Information Hub"
        title="Documents & Legislation"
        description="A reorganized BOCRA resource hub built to improve scanability, document discovery, and access to legislation, reports, guidelines, and consultation material."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Documents & Legislation" },
        ]}
       
      />

      <section className="px-6 py-16">
        <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionNav title="On This Page" items={documentsPageSections} />
          </div>

          <div className="space-y-8">
          

            <DocumentsBrowser categories={legislationCategoriesData} />

            <section id="actions" className="rounded-[1.5rem] border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  Related Actions
                </p>
              
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {quickTaskLinks.map((task) => (
                  <Link
                    key={`documents-${task.title}`}
                    href={task.href}
                    target={task.external ? "_blank" : undefined}
                    rel={task.external ? "noreferrer" : undefined}
                    className="rounded-[1rem] border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                  >
                    <p className="text-sm font-semibold text-white">{task.title}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{task.description}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-6 rounded-[1rem] border border-white/10 bg-white/5 p-4">
                <div className="flex items-start gap-3">
                  <Gavel className="mt-1 h-5 w-5 text-cyan-300" />
                  <div>
                    <h3 className="text-base font-semibold">Looking for the full BOCRA catalogue?</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      Use BOCRA&apos;s original documents portal when you need the complete paginated listing and source download index.
                    </p>
                    <p                 
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                    >
                      Open BOCRA documents portal
                      <ExternalLink className="h-4 w-4" />
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
