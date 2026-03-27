import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Globe,
  ShieldCheck,
  MessageSquare,
  Package,
  Radio,
} from "lucide-react";
import { HeroSlider } from "@/components/hero-slider";
import {
  featuredDocumentResources,
  newsEventsData,
  tenderItemsData,
  quickTaskLinks,
} from "@/lib/data";

const stats = [
  { value: "1.2M+", label: "Mobile Subscribers", color: "text-blue-600" },
  { value: "98%", label: "Population Coverage", color: "text-amber-500" },
  { value: "15+", label: "Licensed Operators", color: "text-green-600" },
  { value: "1000+", label: "Type Approved Devices", color: "text-red-600" },
];

const services = [
  {
    icon: Radio,
    title: "Telecommunications",
    description:
      "Licenses Public Telecommunication Operators (PTOs), oversees tariffs, interconnection, spectrum management, and the converged ICT licensing framework. Currently 3 registered PTOs including BTC and BoFiNet.",
    href: "/regulated-sectors#telecommunications",
    textColor: "text-blue-600",
    borderColor: "border-blue-600",
  },
  {
    icon: Package,
    title: "Broadcasting",
    description:
      "Licenses commercial radio & TV stations including Yarona FM, Duma FM, Gabz FM, and eBotswana TV. Enforces local content quotas and coverage obligations for broadcasters across Botswana.",
    href: "/regulated-sectors#broadcasting",
    textColor: "text-green-600",
    borderColor: "border-green-600",
  },
  {
    icon: ShieldCheck,
    title: "Postal",
    description:
      "No person may provide postal services without a valid BOCRA licence. Ensures safe, reliable, efficient, and affordable postal services nationwide under the Postal Sector Licensing Framework.",
    href: "/regulated-sectors#postal",
    textColor: "text-red-600",
    borderColor: "border-red-600",
  },
  {
    icon: Globe,
    title: "Internet",
    description:
      "Manages the .BW ccTLD as a national resource, administers Second Level Domains, promotes digital inclusion, cybersecurity, and data protection under the Electronic Communications and Transaction Act.",
    href: "/regulated-sectors#internet",
    textColor: "text-yellow-600",
    borderColor: "border-yellow-600",
  },
];

const consumerServices = [
  {
    icon: MessageSquare,
    title: "Complaint Filing",
    description:
      "If you have an issue with your service provider that hasn't been resolved, follow our official procedure to file a complaint with BOCRA.",
    href: "/consumer/complaints",
    cta: "File a Complaint",
  },
];


export default function HomePage() {
  const latestTender = tenderItemsData[0];
  const featuredDocs = featuredDocumentResources.slice(0, 3);

  const pressReleases = newsEventsData.filter(n => n.category === "Press Release").slice(0, 3);
  const publicNotices = newsEventsData.filter(n => n.category === "Public Notice").slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 px-6 pt-32 pb-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.1),_transparent_40%)]" />
        <div className="container relative z-10 mx-auto max-w-6xl">
          <HeroSlider />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="rounded-[3rem] border-2 border-blue-600 bg-white p-10 shadow-xl md:p-14">
            <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center px-4">
                  <p className={`text-5xl font-extrabold ${stat.color} lg:text-6xl`}>
                    {stat.value}
                  </p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REGULATORY SERVICES ───────────────────────────────── */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-12 space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Regulation
            </p>
            <h2 className="text-4xl font-bold text-slate-900">
              Our Regulatory Services
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-7 text-slate-500">
              BOCRA oversees Botswana&apos;s entire communications landscape
              through a converged regulatory framework.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((svc) => (
              <Link
                key={svc.title}
                href={svc.href}
                className={`group flex items-center gap-4 rounded-2xl border ${svc.borderColor} bg-white p-5 shadow-sm transition hover:shadow-md`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition ${svc.textColor}`}
                >
                  <svc.icon className="h-6 w-6" />
                </div>
                <div className="flex flex-1 items-center justify-between">
                  <h3 className={`font-bold ${svc.textColor}`}>
                    {svc.title}
                  </h3>
                  <ArrowRight className={`h-4 w-4 transition group-hover:translate-x-1 ${svc.textColor}`} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROTECTING EVERY MOTSWANA ─────────────────────────── */}
      <section className="bg-white py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-12 space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Consumer
            </p>
            <h2 className="text-4xl font-bold text-slate-900">
              Protecting Every Motswana
            </h2>
          </div>

          <div className="mx-auto grid max-w-2xl gap-6">
            {consumerServices.map((svc) => (
              <article
                key={svc.title}
                className="flex items-center justify-between rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:border-blue-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <svc.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-900">
                    {svc.title}
                  </h3>
                </div>
                <Link
                  href={svc.href}
                  target={svc.href.startsWith("http") ? "_blank" : undefined}
                  rel={svc.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900"
                >
                  {svc.cta} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center space-y-3">
             <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Governance</p>
             <h2 className="text-4xl font-bold text-slate-900 font-open-sans">Documents &amp; Legislation</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Featured Document */}
            <div className="lg:col-span-2 rounded-[2.5rem] border-2 border-blue-600 bg-white overflow-hidden shadow-lg flex flex-col md:flex-row">
              <div className="p-8 md:p-12 flex-1 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 uppercase">Featured Legislation</div>
                <h3 className="text-3xl font-extrabold text-slate-900">CRA Act 2012</h3>
                <div className="space-y-4">
                  <p className="text-lg text-slate-700 font-medium italic">&quot;The cornerstone of communications regulation in Botswana.&quot;</p>
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-blue-900 uppercase tracking-wide">Summary</p>
                    <p className="text-slate-600 leading-relaxed">The Communications Regulatory Authority Act is the founding legislation of BOCRA, establishing the unified authority for telecommunications, broadcasting, and postal sectors.</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-blue-900 uppercase tracking-wide">BOCRA&apos;s Role</p>
                    <p className="text-slate-600 leading-relaxed">BOCRA implements the provisions of this Act to ensure ethical competition, safeguard consumer interests, and promote universal access across the nation.</p>
                  </div>
                </div>
                <div className="pt-4">
                  <Link href="/documents-legislation" className="inline-flex items-center gap-2 rounded-full bg-blue-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800 shadow-md">
                    Read Full Act <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="hidden md:block w-1/3 bg-blue-50 border-l border-blue-100 relative overflow-hidden">
                <ShieldCheck className="absolute -bottom-10 -right-10 h-64 w-64 text-blue-100 rotate-12" />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                   <div className="h-48 w-36 bg-white rounded-lg shadow-2xl border border-slate-200 flex flex-col items-center justify-center p-4">
                      <div className="w-12 h-1 w-full bg-blue-900 rounded-full mb-2" />
                      <div className="w-8 h-1 w-half bg-slate-200 rounded-full mb-8" />
                      <div className="text-center">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">CRA Act</p>
                        <p className="text-xs font-extrabold text-blue-900">2012</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
            
            {/* Quick Links */}
            <div className="space-y-4">
               {featuredDocs.slice(0, 3).map((doc) => (
                  <Link key={doc.title} href={doc.href} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md group">
                     <div className="h-10 w-10 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition">
                        <Package className="h-5 w-5 text-blue-700" />
                     </div>
                     <div className="flex-1">
                        <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{doc.group}</p>
                        <p className="text-sm font-bold text-slate-800">{doc.title}</p>
                     </div>
                     <ExternalLink className="h-4 w-4 text-slate-300 group-hover:text-blue-600 transition" />
                  </Link>
               ))}
               <Link href="/documents-legislation" className="flex items-center justify-center gap-2 p-4 text-sm font-bold text-blue-700 hover:text-blue-900 transition">
                 Browse Document Hub <ArrowRight className="h-4 w-4" />
               </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-12 space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Procurement
            </p>
            <h2 className="text-4xl font-bold text-slate-900">
              Open Tenders
            </h2>
          </div>

          <div className="max-w-xl mx-auto">
            {latestTender && (
              <Link
                href={latestTender.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col rounded-[2rem] border-2 border-blue-600 bg-white overflow-hidden shadow-sm transition hover:shadow-lg"
              >
                <div className="bg-blue-600 p-6 flex justify-between items-center text-white">
                   <h3 className="text-xl font-bold">
                    {latestTender.title}
                  </h3>
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-2" />
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                    <p className="text-sm text-slate-600 font-bold uppercase tracking-wider">
                      Reference: BOCRA/001/2024
                    </p>
                  </div>
                  <p className="text-sm text-slate-500 font-semibold leading-relaxed">
                    Closing Date: <span className="text-slate-900">{latestTender.date}</span>
                  </p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-12 space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Media Updates
            </p>
            <h2 className="text-4xl font-bold text-slate-900">
              Latest News &amp; Events
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {/* 1 Press Release */}
            {pressReleases[0] && (
               <Link
               href={pressReleases[0].href}
               target="_blank"
               rel="noreferrer"
               className="group flex flex-col rounded-[2rem] border-2 border-blue-600 bg-white overflow-hidden shadow-sm transition hover:shadow-lg"
             >
               <div className="bg-blue-600 p-6 flex justify-between items-center text-white">
                  <h3 className="text-lg font-bold">
                   Press Release
                 </h3>
                 <ExternalLink className="h-5 w-5" />
               </div>
               <div className="p-8">
                 <p className="text-[17px] font-extrabold text-slate-900 leading-snug group-hover:text-blue-700 transition">
                   {pressReleases[0].title}
                 </p>
                 <p className="mt-4 text-sm font-bold text-slate-400 uppercase tracking-widest">Read Full Update</p>
               </div>
             </Link>
            )}

            {/* 1 Public Notice */}
            {publicNotices[0] && (
               <Link
               href={publicNotices[0].href}
               target="_blank"
               rel="noreferrer"
               className="group flex flex-col rounded-[2rem] border-2 border-blue-600 bg-white overflow-hidden shadow-sm transition hover:shadow-lg"
             >
               <div className="bg-blue-600 p-6 flex justify-between items-center text-white">
                  <h3 className="text-lg font-bold">
                    Public Notice
                 </h3>
                 <ExternalLink className="h-5 w-5" />
               </div>
               <div className="p-8">
                 <p className="text-[17px] font-extrabold text-slate-900 leading-snug group-hover:text-blue-700 transition">
                   {publicNotices[0].title}
                 </p>
                 <p className="mt-4 text-sm font-bold text-slate-400 uppercase tracking-widest">View Notice</p>
               </div>
             </Link>
            )}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/media/news-events"
              className="inline-flex items-center gap-2 rounded-full border-2 border-blue-900 px-8 py-3 text-sm font-bold text-blue-900 transition hover:bg-blue-900 hover:text-white"
            >
              Access Media Hub <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── RELATED ACTIONS ───────────────────────────────────── */}
      <section className="bg-white py-16 border-t border-slate-200">
        <div className="container mx-auto max-w-[90rem] px-6">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-slate-900">
              Quick Related Actions
            </h2>
            <Link href="/contact" className="hidden md:inline-flex text-sm font-bold text-blue-700 hover:text-blue-900 items-center justify-center">
              View All Services <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickTaskLinks.map((task) => (
              <a
                key={task.title}
                href={task.href}
                target={task.external ? "_blank" : undefined}
                rel={task.external ? "noreferrer" : undefined}
                className="group flex flex-col rounded-2xl bg-slate-50 border border-slate-100 p-6 transition hover:bg-white hover:shadow-lg hover:border-blue-200"
              >
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {task.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {task.description}
                </p>
                <div className="mt-4 flex items-center text-sm font-bold text-blue-600 transition group-hover:text-blue-800">
                  {task.external ? "External Link" : "Quick Access"} 
                  {task.external ? <ExternalLink className="h-3 w-3 ml-1.5" /> : <ArrowRight className="h-3 w-3 ml-1.5" />}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
