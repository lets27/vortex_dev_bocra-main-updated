import { PageIntro } from "@/components/page-intro";
import { regulatedSectorsData } from "@/lib/data";
import { Radio, Package, ShieldCheck, Globe, ArrowRight, BarChart3, Receipt } from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  telecommunications: Radio,
  broadcasting: Package,
  postal: ShieldCheck,
  internet: Globe,
};

const sectorStyles: Record<string, { border: string, text: string, iconText: string }> = {
  telecommunications: { border: "border-[#0D6FA2]", text: "text-[#0D6FA2]", iconText: "text-[#0D6FA2]" },
  broadcasting: { border: "border-[#236D43]", text: "text-[#236D43]", iconText: "text-[#236D43]" },
  postal: { border: "border-[#8A1B29]", text: "text-[#8A1B29]", iconText: "text-[#8A1B29]" },
  internet: { border: "border-[#FDC41B]", text: "text-[#FDC41B]", iconText: "text-[#FDC41B]" },
};

export default function RegulatedSectorsPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <PageIntro
        eyebrow="Industry & Oversight"
        title="Regulated Sectors"
        description="BOCRA oversees Botswana's communications landscape through a converged regulatory framework, ensuring fair competition and consumer protection across all electronic communications."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Regulated Sectors" },
        ]}
      />

      <section className="px-6 py-20">
        <div className="container mx-auto max-w-6xl space-y-16">
          <div className="grid gap-8 lg:grid-cols-2">
            {regulatedSectorsData.map((sector) => {
              const Icon = iconMap[sector.id as keyof typeof iconMap] || Radio;
              const styles = sectorStyles[sector.id] || sectorStyles.telecommunications;
              return (
                <article
                  key={sector.id}
                  id={sector.id}
                  className={`group rounded-[2.5rem] border-2 bg-neutral-100 p-8 shadow-sm transition hover:shadow-md lg:p-10 scroll-mt-24 ${styles.border}`}
                >
                  <div className="flex items-start justify-between">
                    <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm transition ${styles.iconText}`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <Link
                      href={`/regulated-sectors#${sector.id}`}
                      className="rounded-full border border-slate-300 p-2 text-slate-400 transition hover:bg-white hover:text-slate-800"
                    >
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>

                  <div className="mt-8 space-y-6">
                    <div>
                      <h2 className={`text-2xl font-bold uppercase tracking-wide ${styles.text}`}>{sector.title}</h2>
                      <p className="mt-3 text-base leading-7 text-slate-600">
                        {sector.overview}
                      </p>
                    </div>

                    <div className="grid gap-4 pt-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-white p-5 border border-slate-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Receipt className="h-4 w-4 text-slate-500" />
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Tariffs & Pricing</h3>
                        </div>
                        <p className="text-sm leading-6 text-slate-600 line-clamp-3">
                          {sector.tariffs}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white p-5 border border-slate-200">
                        <div className="flex items-center gap-2 mb-2">
                          <BarChart3 className="h-4 w-4 text-slate-500" />
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Market Stats</h3>
                        </div>
                        <p className="text-sm leading-6 text-slate-600 line-clamp-3">
                          {sector.marketStats}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
