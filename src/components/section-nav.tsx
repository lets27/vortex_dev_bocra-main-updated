import Link from "next/link";

export function SectionNav({
  title,
  items,
}: {
  title: string;
  items: { id: string; label: string }[];
}) {
  return (
    <aside className="rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
        {title}
      </p>
      <nav aria-label={title} className="mt-3 space-y-1.5">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`#${item.id}`}
            className="block rounded-lg px-3 py-2 text-[0.92rem] font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
