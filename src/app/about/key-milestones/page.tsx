import { PageIntro } from "@/components/page-intro";
import { milestonesData } from "@/lib/data";
import { History, Calendar, Star } from "lucide-react";
import Link from "next/link";

export default function KeyMilestonesPage() {
  return (
    <div className="bg-neutral-50">
      <PageIntro
        eyebrow="Our History"
        title="Key Milestones"
        description="A timeline of Botswana's regulatory evolution, from the foundational Telecommunications Act of 1996 to the establishment of BOCRA as a converged regulator."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Key Milestones" },
        ]}
      />

      <section className="relative px-6 py-20">
        <div className="container mx-auto max-w-5xl">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[21px] top-0 h-full w-0.5 bg-blue-100 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12 md:space-y-0">
              {milestonesData.map((m, i) => {
                const isEven = i % 2 === 0;
                return (
                  <div key={m.year} className="relative flex items-center md:py-10">
                    {/* Circle Indicator */}
                    <div className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border-4 border-neutral-50 bg-blue-600 text-white shadow-md md:left-1/2 md:-translate-x-1/2">
                      <Calendar className="h-4 w-4" />
                    </div>

                    {/* Content Card container */}
                    <div className={`ml-16 w-full md:ml-0 md:w-[44%] ${isEven ? "md:mr-auto md:text-right" : "md:ml-auto md:text-left"}`}>
                      <div className="group rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:border-blue-300 hover:shadow-lg lg:p-10">
                        <span className="inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-bold text-blue-700">
                          {m.year}
                        </span>
                        <h3 className="mt-4 text-xl font-bold text-slate-900 leading-snug">
                          {m.event}
                        </h3>
                        <div className={`mt-6 flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-blue-500 transition-colors ${isEven ? "md:justify-end" : "justify-start"}`}>
                          Regulatory Impact <Star className="h-3.5 w-3.5 fill-current" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-24 rounded-[2.5rem] bg-slate-900 p-12 text-center text-white shadow-xl shadow-slate-900/20">
            <History className="mx-auto h-12 w-12 text-blue-400" />
            <h2 className="mt-6 text-3xl font-bold">A Legacy of Excellence</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
              BOCRA continues to build on these foundations to ensure a sustainable digital society for all Botswana.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/about"
                className="rounded-full bg-white px-8 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
              >
                About BOCRA
              </Link>
              <Link
                href="/regulated-sectors"
                className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Sectors
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
