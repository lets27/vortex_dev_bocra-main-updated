import { Breadcrumbs } from "@/components/breadcrumbs";

type IntroAction = {
  label: string;
  href: string;
  external?: boolean;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  actions?: IntroAction[];
}) {
  return (
    <section className="border-b border-blue-100 bg-[linear-gradient(135deg,_#0f172a_0%,_#1d4ed8_55%,_#0f766e_100%)] px-6 pb-12 pt-24 text-white">
      <div className="container mx-auto max-w-6xl">
        <Breadcrumbs items={breadcrumbs} className="text-blue-100" />
        <div className="mt-6 max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
            {eyebrow}
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold md:text-5xl">{title}</h1>
          <p className="max-w-2xl text-base leading-7 text-blue-100 md:text-lg md:leading-8">
            {description}
          </p>
          {actions?.length ? (
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noreferrer" : undefined}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {action.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
