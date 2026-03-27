import Link from "next/link";
import { ChevronRight } from "lucide-react";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({
  items,
  className = "",
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-2 text-sm text-slate-500 ${className}`}
    >
      {items.map((item, index) => {
        const isCurrent = index === items.length - 1;

        return (
          <div key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <ChevronRight className="h-4 w-4 text-slate-300" /> : null}
            {item.href && !isCurrent ? (
              <Link
                href={item.href}
                className="rounded-md px-1 py-0.5 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={isCurrent ? "page" : undefined}
                className={isCurrent ? "font-medium text-slate-700" : ""}
              >
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
