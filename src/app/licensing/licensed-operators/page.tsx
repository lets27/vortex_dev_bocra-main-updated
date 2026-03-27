"use client";

import { useState } from "react";
import { PageIntro } from "@/components/page-intro";
import { licensedOperatorsData } from "@/lib/data";
import { Search, Mail, Award, CheckCircle2 } from "lucide-react";

export default function LicensedOperatorsPage() {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Telecommunications", "Broadcasting", "Postal", "Internet"];

  const filteredOperators =
    activeTab === "All"
      ? licensedOperatorsData
      : licensedOperatorsData.filter((op) => op.sector === activeTab);

  return (
    <div className="bg-neutral-50 min-h-screen pb-24">
      <PageIntro
        eyebrow="Licensing"
        title="Licensed Operators"
        description="A comprehensive directory of all service providers authorized by BOCRA to operate within Botswana's communications sector."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Licensing", href: "/licensing" },
          { label: "Licensed Operators" },
        ]}
      />

      <div className="container mx-auto max-w-6xl px-6 mt-16">
        {/* Filter Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm w-full md:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search operators..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              disabled
            />
          </div>
        </div>

        {/* Operators Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredOperators.map((operator) => (
            <div
              key={operator.name}
              className="group flex flex-col justify-between rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-lg hover:border-blue-200"
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                    <Award className="h-6 w-6 text-slate-400" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 border border-emerald-100">
                    <CheckCircle2 className="h-3 w-3" />
                    {operator.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition">
                    {operator.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-blue-600 uppercase tracking-wide">
                    {operator.sector}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Award className="h-4 w-4 text-slate-400" />
                    <span className="font-medium">{operator.licenceType}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span className="font-medium">{operator.contact}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredOperators.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg font-medium text-slate-500">
              No operators found for {activeTab}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
