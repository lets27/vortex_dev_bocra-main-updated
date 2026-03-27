import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Building2, Users } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { aboutOverview, ceoMessage, coreValues, mandateData } from "@/lib/data";
import { Phone, Mail, Radio, Globe } from "lucide-react";

const mandateIconMap: Record<string, React.ElementType> = {
  "Telecommunications": Phone,
  "Internet": Globe,
  "Broadcasting": Radio,
  "Postal": Mail,
};

export default function AboutPage() {
  return (
    <div className="bg-neutral-50">
      <PageIntro
        eyebrow="About BOCRA"
        title="Institutional profile and leadership pathways"
        description="A clearer overview of BOCRA's role, mandate, and leadership structure, organized to help first-time visitors understand what the Authority does and where to go next."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        actions={[
          { label: "Board of Directors", href: "/about/board-of-directors" },
          { label: "Executive Management", href: "/about/executive-management" },
        ]}
      />

      <section className="px-6 py-20">
        <div className="container mx-auto max-w-6xl space-y-10">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
                {aboutOverview.title}
              </p>
              <div className="mt-5 space-y-5 text-lg leading-8 text-slate-600">
                {Array.isArray(aboutOverview.content)
                  ? aboutOverview.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                  : <p>{aboutOverview.content}</p>}
              </div>

              {/* Added Mandate Section */}
              <div className="mt-10 pt-10 border-t border-slate-100">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-6">Our Mandated Sectors</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {mandateData.map((item) => {
                    const Icon = mandateIconMap[item.title] || Globe;
                    return (
                      <div key={item.title} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{item.title}</p>
                          <p className="text-sm text-slate-500 leading-relaxed mt-1">{item.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            <article className="rounded-[2rem] border border-blue-100 bg-[linear-gradient(135deg,_#eff6ff_0%,_#ffffff_100%)] p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
                Message from the Chief Executive
              </p>
              <p className="mt-5 text-base leading-8 text-slate-600">{ceoMessage.content}</p>
              <div className="mt-6 rounded-2xl border border-blue-100 bg-white px-5 py-4">
                <p className="font-semibold text-slate-900">{ceoMessage.author}</p>
                <p className="text-sm text-blue-700">{ceoMessage.role}</p>
              </div>
            </article>
          </div>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
                Core Values
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                Principles that shape BOCRA&apos;s regulatory posture
              </h2>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {coreValues.map((value) => (
                <article key={value.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{value.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{value.description}</p>
                </article>
              ))}
            </div>
          </section>


          <section className="grid gap-5 md:grid-cols-3">
            <Link href="/about/board-of-directors" className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <Users className="h-10 w-10 text-blue-700" />
              <h2 className="mt-5 text-2xl font-bold text-slate-900">Board of Directors</h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                View the board members and their strategic oversight roles.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                Open page <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link href="/about/executive-management" className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <Building2 className="h-10 w-10 text-blue-700" />
              <h2 className="mt-5 text-2xl font-bold text-slate-900">Executive Management</h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Meet the leadership team responsible for daily regulatory operations.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                Open page <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link href="/about/careers" className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <BriefcaseBusiness className="h-10 w-10 text-blue-700" />
              <h2 className="mt-5 text-2xl font-bold text-slate-900">Careers</h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Explore BOCRA&apos;s workplace proposition, benefits, and professional development focus.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                Open page <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </section>
        </div>
      </section>
    </div>
  );
}
