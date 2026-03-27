"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, Phone, Globe, ArrowRight, Activity, Award } from "lucide-react";
import Link from "next/link";

const slides = [
  {
    id: "digital-future",
    eyebrow: "Established 1 April 2013",
    title: "Powering Botswana's Digital Future",
    description: "Building a sustainable digital society through responsive regulation across telecoms, broadcasting, postal, and internet sectors.",
    icon: Activity,
    color: "cyan",
    href: "/about",
    cta: "Learn More",
  },
  {
    id: "mandate",
    eyebrow: "Mandate",
    title: "A converged regulator for the communications era",
    description: "Established under the CRA Act 2012, BOCRA merged the Broadcasting, Telecommunications, and Postal Services Acts into a unified authority.",
    icon: ShieldCheck,
    color: "cyan",
  },
  {
    id: "excellence",
    eyebrow: "Digital Future",
    title: "Regulatory Excellence for a Digital Botswana",
    description: "Ensuring seamless connectivity, fair competition, and consumer protection across the entire communications landscape.",
    icon: Award,
    color: "blue",
  },
  {
    id: "motswana",
    eyebrow: "Consumer First",
    title: "A Motswana First Regulatory Approach",
    description: "Championing a human-centric regulatory posture to ensure an inclusive digital society for every citizen.",
    icon: Activity,
    color: "green",
  },
  {
    id: "complaints",
    eyebrow: "Consumer Advocacy",
    title: "Empowering Consumers through fair resolution",
    description: "Have a dispute with your service provider? Our formal complaint process ensures your rights are protected and heard.",
    icon: Phone,
    color: "red",
    href: "/complaints",
    cta: "File a Complaint",
  },
  {
    id: "licensing",
    eyebrow: "Industry Growth",
    title: "Simplified Unified Licensing Framework",
    description: "Streamlined application and renewal processes for all regulated sectors including Telecoms, Broadcasting, and Postal.",
    icon: Globe,
    color: "yellow",
    href: "/licensing",
    cta: "Explore Licensing",
  },
];

export const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative h-full w-full min-h-[500px] flex flex-col justify-center items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative group w-full max-w-5xl"
        >
          <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-cyan-500/20 to-blue-600/20 blur-2xl opacity-50 transition group-hover:opacity-75" />
          <div className="relative rounded-[3rem] border border-white/20 bg-white/10 p-12 md:p-16 backdrop-blur-xl shadow-2xl text-center flex flex-col items-center">
            <div className="space-y-8 max-w-3xl">
              <div className="flex flex-col items-center gap-4">
                <div className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 text-cyan-300 shadow-inner`}>
                  <slide.icon className="h-8 w-8" />
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 border border-white/10">
                  <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                    {slide.eyebrow}
                  </p>
                </div>
              </div>

              <h1 className="text-4xl font-bold leading-[1.15] text-white md:text-5xl lg:text-6xl font-open-sans">
                {slide.title}
              </h1>
              
              <p className="text-xl leading-relaxed text-blue-50/90 max-w-2xl mx-auto">
                {slide.description}
              </p>

              {slide.cta && (
                <div className="pt-6 flex justify-center">
                  <Link
                    href={slide.href || "#"}
                    className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-base font-bold text-blue-900 transition hover:bg-cyan-50 hover:scale-105 active:scale-95 shadow-lg"
                  >
                    {slide.cta} <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 transition-all duration-500 rounded-full ${
              current === i ? "w-16 bg-white" : "w-2 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
