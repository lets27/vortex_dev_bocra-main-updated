"use client";

import { PageIntro } from "@/components/page-intro";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <PageIntro
        eyebrow="Get in Touch"
        title="Contact Us"
        description="We are here to assist you with regulatory queries, licensing support, and consumer complaints. Reach out to us using the contact details below or send us a message directly."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <section className="px-6 py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16">
            
            {/* Contact Information */}
            <div className="space-y-10">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 leading-tight">Official Contact Information</h2>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  You can visit our headquarters, call our support lines, or email us directly. We aim to respond to all inquiries as promptly as possible.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Physical Address</h3>
                    <p className="mt-1 text-slate-600 leading-relaxed">
                      Plot 50671, Independence Avenue<br />
                      Private Bag 00495<br />
                      Gaborone, Botswana
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Telephone Lines</h3>
                    <p className="mt-1 text-slate-600">
                      General: <a href="tel:+2673685500" className="text-blue-600 hover:underline">+267 368 5500</a><br />
                      Complaints: <a href="tel:+2673685553" className="text-blue-600 hover:underline">+267 368 5553</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-700">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Email Addresses</h3>
                    <p className="mt-1 text-slate-600">
                      General Enquiries: <a href="mailto:info@bocra.org.bw" className="text-blue-600 hover:underline">info@bocra.org.bw</a><br />
                      Consumer Complaints: <a href="mailto:Consumer@BOCRA.org.bw" className="text-blue-600 hover:underline">Consumer@BOCRA.org.bw</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Write to Us Form */}
            <div className="rounded-[2.5rem] bg-white p-8 shadow-sm border border-slate-200 lg:p-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Write to Us</h3>
              <p className="text-sm text-slate-500 mb-8">Send us your queries directly through this secure form. All fields marked with * are required.</p>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-bold text-slate-700">First Name *</label>
                    <input type="text" id="firstName" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-bold text-slate-700">Last Name *</label>
                    <input type="text" id="lastName" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-slate-700">Email Address *</label>
                  <input type="email" id="email" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="john.doe@example.com" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-bold text-slate-700">Subject *</label>
                  <select id="subject" required defaultValue="" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                    <option value="" disabled>Select an inquiry type...</option>
                    <option value="general">General Enquiry</option>
                    <option value="licensing">Licensing Support</option>
                    <option value="complaint">Complaint Follow-up</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold text-slate-700">Message *</label>
                  <textarea id="message" rows={4} required className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" placeholder="How can we help you?"></textarea>
                </div>

                <button type="submit" className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                  Send Message <Send className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
