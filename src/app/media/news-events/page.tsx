import { PageIntro } from "@/components/page-intro";
import { NewsCard } from "@/components/news-card";
import { newsEventsData } from "@/lib/data";

export default function NewsEventsPage() {
  return (
    <div className="bg-neutral-50">
      <PageIntro
        eyebrow="BOCRA Media"
        title="News"
        description="A cleaner, blog-style view of updates sourced from BOCRA's official News & Events page, designed to make notices, releases, and newsletters easier to scan."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News" },
        ]}
      />

      <section className="relative overflow-hidden px-6 py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.08),_transparent_45%)]" />
        <div className="container relative mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
              Official Updates
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
              Browse the latest notices in a more readable card layout
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Each card keeps the summary short, opens directly to the original document, and reveals key highlights as a quick animated preview.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {newsEventsData.map((item, index) => (
              <NewsCard
                key={`${item.title}-${item.date}`}
                item={item}
                featured={index === 0}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
