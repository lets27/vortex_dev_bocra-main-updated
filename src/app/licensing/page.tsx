"use client";

import { PageIntro } from "@/components/page-intro";
import { licensingProcessData } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";



export default function LicensingPage() {
  return (
    <div className="bg-neutral-50">
      <PageIntro
        eyebrow="Licensing & Compliance"
        title="Application Process"
        description="BOCRA regulates the communications sector through a standardized licensing framework. Follow our clear application process to secure authorization for your services."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Licensing" },
        ]}
      />

      <section className="px-6 py-20">
        <div className="container mx-auto max-w-5xl space-y-32">
          

          {/* ── THE PROCESS ───────────────────────────────────────── */}
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Standard Application Process</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
                A streamlined pathway for businesses and operators seeking regulatory approval.
              </p>
            </div>

            <div className="relative">
              {/* Horizontal connecting line for desktop */}
              <div className="absolute left-10 right-10 top-12 hidden h-0.5 bg-blue-100 lg:block" />
              
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
                {licensingProcessData.steps.map((step, i) => (
                  <div key={step.title} className="group relative flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-blue-300">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 border border-slate-200 shadow-sm font-bold text-slate-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── LICENCE CATEGORIES ────────────────────────────────── */}
          <div className="space-y-10">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-slate-900">Licence Categories</h2>
              <p className="mt-4 text-lg text-slate-600">
                Understand which type of authorization your operation requires.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {licensingProcessData.categories.map((cat) => (
                <div key={cat.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900">{cat.name}</h3>
                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    {cat.info}
                  </p>
                  <Link
                    href="/documents-legislation"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 transition hover:text-blue-950"
                  >
                    View Guidelines <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-blue-900 p-10 text-center text-white shadow-xl shadow-blue-900/20">
            <h2 className="text-3xl font-bold">Ready to apply?</h2>
            <p className="mt-4 text-blue-100 opacity-80">
              Submit your licensing applications and register seamlessly through our official Consumer Portal.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/consumer-portal"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-red-700 shadow-lg"
              >
                Access Consumer Portal <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

