"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import type { Id } from "../../../convex/_generated/dataModel";
import { Activity, AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { PageIntro } from "@/components/page-intro";

type DashboardOperatorId = Id<"operators"> | null;

const metricToneClasses = {
  neutral: "bg-slate-100 text-slate-600",
  positive: "bg-emerald-50 text-emerald-700",
  caution: "bg-amber-50 text-amber-800",
} as const;

const riskLevelClasses = {
  LOW: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  MEDIUM: "bg-amber-50 text-amber-700 ring-amber-600/20",
  HIGH: "bg-red-50 text-red-700 ring-red-600/20",
} as const;

export default function DashboardPage() {
  const [activeOperatorId, setActiveOperatorId] =
    useState<DashboardOperatorId>(null);
  const dashboardAnalytics = useQuery(
    api.public.metrics.getDashboardAnalytics,
    activeOperatorId === null ? {} : { operatorId: activeOperatorId },
  );
  const operatorFilters = dashboardAnalytics?.operatorFilters ?? [];
  const activeFilterId =
    dashboardAnalytics?.selectedOperatorId ?? activeOperatorId;
  const activeView = dashboardAnalytics?.view;
  const filteredOperatorRows = dashboardAnalytics?.operatorRows ?? [];
  const isLoading = dashboardAnalytics === undefined;

  return (
    <div className="min-h-screen bg-neutral-50 pb-24">
      <PageIntro
        eyebrow="Intelligence Hub"
        title="Regulatory Dashboard"
        description="Live Convex analytics focused on operator performance, complaint volumes, and compliance signals across BOCRA-regulated services."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Dashboard" },
        ]}
      />

      <div className="container mx-auto max-w-7xl space-y-12 px-4 pt-12 md:px-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-800">Filter by Operator</h2>
            <p className="text-sm text-slate-500">
              Switch companies to refetch company-specific analytics from Convex. No complainant information is displayed.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
            <button
              onClick={() => setActiveOperatorId(null)}
              className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                activeFilterId === null
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              All Operators
            </button>

            {operatorFilters.map((operator) => (
              <button
                key={operator.operatorId}
                onClick={() => setActiveOperatorId(operator.operatorId)}
                className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                  activeFilterId === operator.operatorId
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {operator.label}
              </button>
            ))}
          </div>
        </div>

        <section>
          <div className="mb-6 flex items-center gap-3">
            <Activity className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900">
              {activeView?.label ?? "All Operators"} Analytics
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {isLoading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
                    <div className="mt-5 h-10 w-20 animate-pulse rounded bg-slate-200" />
                    <div className="mt-4 h-8 w-36 animate-pulse rounded-full bg-slate-100" />
                  </div>
                ))
              : activeView?.globalMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                  >
                    <p className="text-sm font-semibold text-slate-500">{metric.label}</p>
                    <div className="mt-4 space-y-4">
                      <h3 className="text-3xl font-bold text-slate-900">{metric.value}</h3>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${metricToneClasses[metric.tone]}`}
                      >
                        {metric.detail}
                      </span>
                    </div>
                  </div>
                ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="relative overflow-hidden rounded-[2.5rem] border border-red-100 bg-red-50 p-8">
            <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-red-100 opacity-50 blur-3xl" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-red-950">
                  {activeView?.watchlist.sectionTitle ?? "Operator Watchlist"}
                </h2>
              </div>

              <div className="rounded-2xl border border-white bg-white/60 p-6 backdrop-blur-md">
                {isLoading ? (
                  <div className="space-y-4">
                    <div className="h-4 w-32 animate-pulse rounded bg-red-100" />
                    <div className="h-10 w-52 animate-pulse rounded bg-white" />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-16 animate-pulse rounded-xl bg-white" />
                      <div className="h-16 animate-pulse rounded-xl bg-white" />
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="mb-1 text-sm font-bold uppercase tracking-widest text-red-500">
                      {activeView?.watchlist.kicker}
                    </p>
                    <h3 className="mb-3 text-3xl font-bold text-slate-900">
                      {activeView?.watchlist.title}
                    </h3>
                    <p className="mb-5 max-w-xl text-sm leading-6 text-slate-600">
                      {activeView?.watchlist.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      {activeView?.watchlist.stats.map((stat) => (
                        <div key={stat.label}>
                          <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                          <p className="text-lg font-bold text-slate-800">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>

          <section className="relative flex flex-col justify-center overflow-hidden rounded-[2.5rem] border border-blue-900 bg-blue-950 p-8 text-white">
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
            <div className="absolute bottom-0 right-0 h-64 w-64 translate-x-1/4 translate-y-1/2 rounded-full bg-blue-500 opacity-20 blur-3xl" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-blue-800/50 text-blue-300">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-blue-100">
                  {activeView?.highlight.sectionTitle ?? "Performance Highlight"}
                </h2>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">
                {isLoading ? (
                  <div className="space-y-4">
                    <div className="h-4 w-32 animate-pulse rounded bg-white/15" />
                    <div className="h-10 w-52 animate-pulse rounded bg-white/15" />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-16 animate-pulse rounded-xl bg-white/10" />
                      <div className="h-16 animate-pulse rounded-xl bg-white/10" />
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="mb-1 text-sm font-bold uppercase tracking-widest text-cyan-400">
                      {activeView?.highlight.kicker}
                    </p>
                    <h3 className="mb-3 text-3xl font-bold text-white">
                      {activeView?.highlight.title}
                    </h3>
                    <p className="mb-5 max-w-xl text-sm leading-6 text-blue-100/80">
                      {activeView?.highlight.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      {activeView?.highlight.stats.map((stat) => (
                        <div key={stat.label}>
                          <p className="text-xs font-medium text-blue-200/70">{stat.label}</p>
                          <p className="text-lg font-bold text-white">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
        </div>

        <section className="pt-8">
          <div className="mb-8 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-slate-700" />
            <h2 className="text-2xl font-bold text-slate-900">
              Operator Analytics Snapshot
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">
                      Operator Name
                    </th>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">
                      Sector
                    </th>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">
                      Complaints
                    </th>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">
                      Risk Level
                    </th>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">
                      Compliance Score
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {isLoading ? (
                    Array.from({ length: 4 }).map((_, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4">
                          <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
                        </td>
                        <td className="px-6 py-4">
                          <div className="h-5 w-24 animate-pulse rounded bg-slate-100" />
                        </td>
                        <td className="px-6 py-4">
                          <div className="h-5 w-16 animate-pulse rounded bg-slate-100" />
                        </td>
                        <td className="px-6 py-4">
                          <div className="h-6 w-24 animate-pulse rounded-full bg-slate-100" />
                        </td>
                        <td className="px-6 py-4">
                          <div className="h-5 w-32 animate-pulse rounded bg-slate-100" />
                        </td>
                      </tr>
                    ))
                  ) : filteredOperatorRows.length > 0 ? (
                    filteredOperatorRows.map((operator) => (
                      <tr key={operator.operatorId} className="transition hover:bg-slate-50/50">
                        <td className="px-6 py-4 font-bold text-slate-900">
                          {operator.name}
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-500/10">
                            {operator.sector}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-900">
                            {operator.complaintCount.toLocaleString()}
                          </p>
                          <p className="text-xs text-slate-500">
                            {operator.escalatedComplaintCount.toLocaleString()} escalated
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${riskLevelClasses[operator.riskLevel]}`}
                          >
                            {operator.riskLabel}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {operator.complianceScore === null ? (
                            <span className="font-medium text-slate-400">N/A</span>
                          ) : (
                            <div className="flex items-center gap-3">
                              <div className="h-2 w-24 rounded-full bg-slate-100">
                                <div
                                  className={`h-2 rounded-full ${
                                    operator.complianceScore >= 85
                                      ? "bg-emerald-500"
                                      : operator.complianceScore >= 70
                                        ? "bg-amber-500"
                                        : "bg-red-500"
                                  }`}
                                  style={{ width: `${operator.complianceScore}%` }}
                                />
                              </div>
                              <span className="font-bold text-slate-900">
                                {operator.complianceLabel}
                              </span>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                        <p className="font-medium">
                          No operator analytics are available for this selection yet.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
