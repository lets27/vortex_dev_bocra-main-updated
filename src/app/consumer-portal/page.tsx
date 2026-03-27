"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lightbulb, Mail, Lock, User, Send, Building2 } from "lucide-react";

export default function ConsumerPortalAuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex min-h-screen bg-slate-50">
      
      {/* Left Column: Fun Fact & Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-blue-900 overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.2),_transparent_50%)]" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-blue-800/50 blur-3xl" />
        
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-200 transition-colors hover:text-white font-bold text-sm">
            <ArrowLeft className="h-4 w-4" /> Back to Main Site
          </Link>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/20 backdrop-blur-md text-blue-300">
            <Lightbulb className="h-8 w-8" />
          </div>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight mb-6">
            Connecting Botswana, Protecting You.
          </h2>
          
          <div className="rounded-2xl bg-blue-950/40 p-8 backdrop-blur-sm border border-blue-500/20">
            <h3 className="text-blue-300 font-bold uppercase tracking-widest text-xs mb-3">BOCRA Fun Fact</h3>
            <p className="text-lg leading-relaxed text-blue-50 font-medium italic">
              &quot;Did you know? BOCRA was established on 1 April 2013 as a converged regulator. This means we are uniquely positioned to oversee Telecommunications, Internet, Broadcasting, and Postal sectors all under one roof!&quot;
            </p>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-sm font-bold text-blue-400">
            © 2026 Botswana Communications Regulatory Authority
          </p>
        </div>
      </div>

      {/* Right Column: Authentication Form */}
      <div className="flex w-full lg:w-1/2 flex-col justify-center px-8 py-12 sm:px-16 lg:px-24">
        <div className="mx-auto w-full max-w-sm">
          
          {/* Mobile Back Link */}
          <div className="mb-8 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2 text-slate-500 transition-colors hover:text-slate-900 font-bold text-sm">
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
          </div>

          <div className="mb-10 mt-4 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <Building2 className="h-7 w-7" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Consumer Portal</h1>
            <p className="mt-2 text-sm text-slate-500 font-medium">Access your licenses and complaints dashboard</p>
          </div>

          {/* Tab Switcher */}
          <div className="mb-8 flex rounded-xl bg-slate-200 p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition-all ${
                isLogin ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition-all ${
                !isLogin ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Form Area */}
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div className="space-y-2 relative">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2 relative">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="jane@example.com"
                />
              </div>
            </div>

            <div className="space-y-2 relative">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Password</label>
                {isLogin && (
                  <a href="#" className="text-xs font-bold text-blue-600 hover:text-blue-800">Forgot password?</a>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="password"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 group"
            >
              {isLogin ? "Sign In to Portal" : "Create Portal Account"}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>

          {/* Secure Note */}
          <div className="mt-8 text-center">
            <p className="text-xs font-semibold text-slate-400">
              Your data is secured by industry standard encryption.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

