"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/lib/data";
import { cn } from "@/lib/utils";
import { SiteSearch } from "@/components/site-search";

function isItemActive(pathname: string, href?: string) {
  if (!href) {
    return false;
  }

  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenDesktopMenu(null);
      }
    }

    window.addEventListener("mousedown", handleOutsideClick);
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const shellClassName = scrolled
    ? "border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur"
    : "bg-slate-950/80 backdrop-blur";

  function handleNavigate() {
    setMobileMenuOpen(false);
    setOpenMobileMenu(null);
    setOpenDesktopMenu(null);
  }

  const topBar = (
    <div className={cn(
      "border-b border-slate-200 bg-white py-3 transition-all",
      scrolled ? "hidden lg:hidden" : "block shadow-sm"
    )}>
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
        {/* LOGO & STACKED NAME - Left */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <div className="flex items-center gap-3">
              <div className="flex flex-col select-none border-r border-slate-200 pr-4">
                <span className="text-3xl font-bold tracking-tight text-[#929497]">
                  BOCRA
                </span>
                <div className="mt-1 flex gap-2 pl-0.5">
                  <div className="h-4 w-4 rounded-full bg-[#0D6FA2]" title="Blue" />
                  <div className="h-4 w-4 rounded-full bg-[#236D43]" title="Green" />
                  <div className="h-4 w-4 rounded-full bg-[#8A1B29]" title="Maroon" />
                  <div className="h-4 w-4 rounded-full bg-[#FDC41B]" title="Yellow" />
                </div>
              </div>
              <div className="flex flex-col text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#929497] leading-tight">
                <span>Botswana Communications</span>
                <span>Regulatory Authority</span>
              </div>
            </div>
          </Link>
        </div>

        {/* GROUPED CONTACTS - Right (Email not far right) */}
        <div className="flex items-center gap-8">
          <a href="mailto:info@bocra.org.bw" className="flex flex-col items-end group">
            <span className="text-[0.6rem] font-bold uppercase tracking-widest text-slate-400 group-hover:text-blue-500 transition-colors">Email Address</span>
            <span className="text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">info@bocra.org.bw</span>
          </a>
          <a href="tel:+2673685500" className="flex flex-col items-end group border-l border-slate-200 pl-8">
            <span className="text-[0.6rem] font-bold uppercase tracking-widest text-slate-400 group-hover:text-blue-500 transition-colors">Telephone</span>
            <span className="text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">+267 368 5500</span>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all", shellClassName)}>
      {topBar}
      
      <div ref={navRef} className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between gap-4 py-3 lg:justify-end">
          {/* Mobile Logo Visibility */}
          <div className="lg:hidden">
            <Link href="/" className="flex flex-col">
              <span className={cn("text-xl font-bold", scrolled ? "text-slate-900" : "text-white")}>BOCRA</span>
            </Link>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <nav aria-label="Primary" className="flex items-center gap-2">
              {mainNav.map((item) => {
                const active = isItemActive(pathname, item.href);
                const childActive = item.children?.some((child) => isItemActive(pathname, child.href));

                if (!item.children?.length) {
                  return (
                    <Link
                      key={item.title}
                      href={item.href ?? "#"}
                      onClick={handleNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-[0.92rem] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                        active
                          ? "bg-blue-50 text-blue-800"
                          : scrolled
                            ? "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
                            : "text-slate-100 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      {item.title}
                    </Link>
                  );
                }

                const expanded = openDesktopMenu === item.title;

                return (
                  <div key={item.title} className="relative flex items-center gap-1">
                    <Link
                      href={item.href ?? "#"}
                      onClick={handleNavigate}
                      aria-current={active || childActive ? "page" : undefined}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-[0.92rem] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                        active || childActive
                          ? "bg-blue-50 text-blue-800"
                          : scrolled
                            ? "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
                            : "text-slate-100 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-label={`Toggle ${item.title} submenu`}
                      onClick={() =>
                        setOpenDesktopMenu((currentValue) =>
                          currentValue === item.title ? null : item.title
                        )
                      }
                      onKeyDown={(event) => {
                        if (event.key === "Escape") {
                          setOpenDesktopMenu(null);
                        }
                      }}
                      className={cn(
                        "rounded-full p-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                        active || childActive
                          ? "bg-blue-50 text-blue-800"
                          : scrolled
                            ? "text-slate-500 hover:bg-slate-100 hover:text-blue-700"
                            : "text-slate-100 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      <ChevronDown className={cn("h-4 w-4 transition", expanded ? "rotate-180" : "")} />
                    </button>

                    {expanded ? (
                      <div className="absolute left-0 top-[calc(100%+0.65rem)] w-64 rounded-[1.25rem] border border-slate-200 bg-white p-2 shadow-[0_18px_55px_rgba(15,23,42,0.16)]">
                        {item.children.map((child) => (
                          <Link
                            key={child.title}
                            href={child.href}
                            onClick={handleNavigate}
                            className={cn(
                              "block rounded-xl px-4 py-2.5 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                              isItemActive(pathname, child.href)
                                ? "bg-blue-50 font-semibold text-blue-800"
                                : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                            )}
                          >
                            {child.title}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>

            <SiteSearch />
           
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <SiteSearch />
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-primary-nav"
              aria-label={mobileMenuOpen ? "Close main menu" : "Open main menu"}
              onClick={() => setMobileMenuOpen((currentState) => !currentState)}
              className={cn(
                "rounded-xl p-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                scrolled ? "text-slate-800 hover:bg-slate-100" : "text-white hover:bg-white/10"
              )}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div
            id="mobile-primary-nav"
            className="mb-4 rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile primary" className="space-y-2">
              {mainNav.map((item) => {
                const active = isItemActive(pathname, item.href);
                const childActive = item.children?.some((child) => isItemActive(pathname, child.href));

                if (!item.children?.length) {
                  return (
                    <Link
                      key={item.title}
                      href={item.href ?? "#"}
                      onClick={handleNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-xl px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                        active ? "bg-blue-50 text-blue-800" : "text-slate-700 hover:bg-slate-50"
                      )}
                    >
                      {item.title}
                    </Link>
                  );
                }

                const expanded = openMobileMenu === item.title;

                return (
                  <div key={item.title} className="rounded-[1rem] border border-slate-200">
                    <div className="flex items-center justify-between gap-2 p-2">
                      <Link
                        href={item.href ?? "#"}
                        onClick={handleNavigate}
                        aria-current={active || childActive ? "page" : undefined}
                        className={cn(
                          "flex-1 rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                          active || childActive ? "bg-blue-50 text-blue-800" : "text-slate-700 hover:bg-slate-50"
                        )}
                      >
                        {item.title}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-label={`Toggle ${item.title} submenu`}
                        onClick={() =>
                          setOpenMobileMenu((currentValue) =>
                            currentValue === item.title ? null : item.title
                          )
                        }
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <ChevronDown className={cn("h-4 w-4 transition", expanded ? "rotate-180" : "")} />
                      </button>
                    </div>

                    {expanded ? (
                      <div className="space-y-1 border-t border-slate-200 p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.title}
                            href={child.href}
                            onClick={handleNavigate}
                            className={cn(
                              "block rounded-lg px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                              isItemActive(pathname, child.href)
                                ? "bg-blue-50 font-medium text-blue-800"
                                : "text-slate-600 hover:bg-slate-50"
                            )}
                          >
                            {child.title}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>

          </div>
        ) : null}
      </div>
    </header>
  );
}
