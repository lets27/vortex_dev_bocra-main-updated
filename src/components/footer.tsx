import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { mainNav } from "@/lib/data";

type FooterItem = {
  label: string;
  href: string;
  external?: boolean;
};

const footerColumns = {
  about: [
    { label: "About BOCRA", href: "/about" },
    { label: "Board of Directors", href: "/about/board-of-directors" },
    { label: "Executive Management", href: "/about/executive-management" },
    { label: "Careers", href: "/about/careers" },
    { label: "Our Mandate", href: "/about" },
  ],
  consumer: [
    { label: "Consumer Complaints", href: "/complaints" },
    { label: "Consumer Rights", href: "https://www.bocra.org.bw/consumer", external: true },
    { label: "SIM Registration", href: "https://www.bocra.org.bw/sim-registration", external: true },
    { label: "Type Approval Search", href: "https://www.bocra.org.bw/type-approval", external: true },
    { label: "FAQ", href: "https://www.bocra.org.bw/faq", external: true },
  ],
  industry: [
    { label: "Licensing (Telecoms)", href: "/documents-legislation" },
    { label: "Broadcasting Licences", href: "/documents-legislation" },
    { label: "Postal Licensing", href: "/documents-legislation" },
    { label: ".BW Domain Registry", href: "https://www.bocra.org.bw/bw-domain", external: true },
    { label: "Tenders", href: "/tenders" },
  ],
  resources: [
    { label: "Documents & Legislation", href: "/documents-legislation" },
    { label: "News & Events", href: "/media/news-events" },
    { label: "Annual Reports", href: "/documents-legislation" },
    { label: "Consultation Papers", href: "/documents-legislation" },
  ],
};

const navbarHrefs = new Set(
  mainNav.flatMap((item) => [
    ...(item.href ? [item.href] : []),
    ...(item.children?.map((child) => child.href) ?? []),
  ]),
);

function FooterNavItem({ item }: { item: FooterItem }) {
  const sharedClassName =
    "inline-flex items-center gap-1 text-sm text-neutral-400";
  const interactiveClassName = `${sharedClassName} transition hover:text-white`;
  const isNavbarLink = navbarHrefs.has(item.href);

  if (!isNavbarLink) {
    return (
      <span className={sharedClassName}>
        {item.label}
        {item.external ? <ExternalLink className="h-3 w-3 opacity-50" /> : null}
      </span>
    );
  }

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        className={interactiveClassName}
      >
        {item.label}
        <ExternalLink className="h-3 w-3 opacity-50" />
      </a>
    );
  }

  return (
    <Link href={item.href} className={interactiveClassName}>
      {item.label}
    </Link>
  );
}

export const Footer = () => {
  return (
    <footer className="border-t border-neutral-800 bg-slate-950 text-neutral-300">
      {/* Main grid */}
      <div className="container mx-auto px-4 py-14 md:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand col – spans 1 extra unit */}
          <div className="flex flex-col gap-5 lg:col-span-1">
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-white">
                  BOCRA
                </span>
                <div className="mt-1 flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-[#0D6FA2]" />
                  <div className="h-2 w-2 rounded-full bg-[#236D43]" />
                  <div className="h-2 w-2 rounded-full bg-[#8A1B29]" />
                  <div className="h-2 w-2 rounded-full bg-[#FDC41B]" />
                </div>
              </div>
            <p className="text-sm leading-6 text-neutral-400">
              Regulating Botswana&apos;s communications sector for a connected,
              digitally-driven, and inclusive society since 1 April 2013.
            </p>
            <div className="space-y-2 text-sm text-neutral-400">
              <a
                href="tel:+26739577552"
                className="flex items-center gap-2 transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-cyan-400" />
                +267 395 7755
              </a>
              <a
                href="mailto:info@bocra.org.bw"
                className="flex items-center gap-2 transition hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-400" />
                info@bocra.org.bw
              </a>
              <span className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                Plot 50671, Independence Ave, Gaborone
              </span>
            </div>
          </div>

          {/* About */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              About BOCRA
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerColumns.about.map((item) => (
                <li key={item.label}>
                  <FooterNavItem item={item} />
                </li>
              ))}
            </ul>
          </div>

          {/* Consumer */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Consumer
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerColumns.consumer.map((item) => (
                <li key={item.label}>
                  <FooterNavItem item={item} />
                </li>
              ))}
            </ul>
          </div>

          {/* Industry */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Industry
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerColumns.industry.map((item) => (
                <li key={item.label}>
                  <FooterNavItem item={item} />
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Resources
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerColumns.resources.map((item) => (
                <li key={item.label}>
                  <FooterNavItem item={item} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-500 md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Botswana Communications Regulatory
            Authority. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:complaints@bocra.org.bw"
              className="transition hover:text-white"
            >
              complaints@bocra.org.bw
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
