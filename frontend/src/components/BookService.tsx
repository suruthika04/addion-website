"use client";

import React, { useState } from "react";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { Check, ArrowUpRight, Clock, ShieldCheck, MessageCircle, Sparkles } from "lucide-react";

export const BookService: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>("Website Design & Development");
  const [timeline, setTimeline] = useState<string>("Standard (2-3 Weeks)");
  const [clientName, setClientName] = useState<string>("");
  const [brief, setBrief] = useState<string>("");

  const timelineOptions = [
    "Immediate (Under 1 Week)",
    "Standard (2-3 Weeks)",
    "Flexible / Enterprise Scope",
  ];

  // Construct direct dynamic WhatsApp booking URL
  const buildBookingWhatsAppUrl = () => {
    let message = `Hello Suruthika C D, I would like to book a service with Addion Business Solutions:`;
    if (clientName.trim()) {
      message += `\nName: ${clientName.trim()}`;
    }
    message += `\nSelected Service: ${selectedService}`;
    message += `\nTarget Timeline: ${timeline}`;
    if (brief.trim()) {
      message += `\nProject Brief: ${brief.trim()}`;
    }
    return getWhatsAppUrl(message);
  };

  return (
    <section id="book-service" className="py-24 md:py-32 relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111215] border border-white/[0.08] text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">
            <span>Direct Client Onboarding</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display text-white">
            Book Your Service
          </h2>
          <p className="text-base text-[#9CA3AF] leading-relaxed">
            Select your desired engagement scope below. Your specifications automatically populate a direct WhatsApp consultation with founder Suruthika C D.
          </p>
        </div>

        {/* Main Booking Interface Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column (Interactive Configurator) */}
          <div className="lg:col-span-8 rounded-2xl bg-[#111215] border border-white/[0.08] p-6 sm:p-8 space-y-8 shadow-xl">
            {/* Step 1: Service Selection */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-3">
                1. Select Desired Service
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {siteConfig.services.map((service) => {
                  const isSelected = selectedService === service.title;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedService(service.title)}
                      className={`text-left p-4 rounded-xl border transition-all duration-200 flex items-start justify-between gap-3 ${
                        isSelected
                          ? "bg-[#16181D] border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.06)]"
                          : "bg-[#080808]/60 border-white/[0.06] hover:border-white/[0.18]"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-white tracking-tight">
                          {service.title}
                        </div>
                        <div className="text-[11px] text-[#9CA3AF] mt-1 line-clamp-1">
                          {service.description}
                        </div>
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? "border-white bg-white text-black"
                            : "border-white/20 bg-transparent"
                        }`}
                      >
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[2.5]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Timeline Selection */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-3">
                2. Target Project Timeline
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {timelineOptions.map((opt) => {
                  const isSelected = timeline === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTimeline(opt)}
                      className={`p-3.5 rounded-xl border text-xs font-medium transition-all duration-200 text-center ${
                        isSelected
                          ? "bg-[#16181D] border-white/40 text-white font-semibold"
                          : "bg-[#080808]/60 border-white/[0.06] text-[#9CA3AF] hover:border-white/[0.18] hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Client Name & Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-2">
                  Your Name / Organization
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Alex Henderson or Acme Labs"
                  className="w-full px-4 py-3 rounded-xl bg-[#080808]/70 border border-white/[0.08] text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-2">
                  Brief Project Requirements (Optional)
                </label>
                <input
                  type="text"
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="e.g. 5-page enterprise site or n8n CRM flow"
                  className="w-full px-4 py-3 rounded-xl bg-[#080808]/70 border border-white/[0.08] text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Right Summary & Instant Dispatch Card */}
          <div className="lg:col-span-4 rounded-2xl bg-[#111215] border border-white/[0.08] p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
            {/* Top Gloss accent */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.18] to-transparent" />

            <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
              Booking Scope Summary
            </div>

            <div className="space-y-3 pb-6 border-b border-white/[0.06]">
              <div className="flex justify-between items-start text-xs">
                <span className="text-[#9CA3AF]">Service:</span>
                <span className="font-semibold text-white text-right max-w-[200px]">
                  {selectedService}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#9CA3AF]">Timeline:</span>
                <span className="text-white/90 font-mono">{timeline}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#9CA3AF]">Lead Contact:</span>
                <span className="text-white/90">Suruthika C D</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#9CA3AF]">WhatsApp Direct:</span>
                <span className="text-white font-mono">+91 94897 64586</span>
              </div>
            </div>

            {/* Direct WhatsApp CTA Button */}
            <div>
              <a
                href={buildBookingWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-white text-[#080808] font-semibold text-sm tracking-tight transition-all duration-200 hover:bg-neutral-200 hover:shadow-[0_0_28px_rgba(255,255,255,0.22)] active:scale-[0.98]"
              >
                <span>Confirm &amp; Book on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
              </a>
            </div>

            {/* Assurance Points */}
            <div className="space-y-2 pt-2 text-[11px] text-[#9CA3AF]">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 stroke-[1.5] text-white/70" />
                <span>Typical response within 2 hours</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 stroke-[1.5] text-white/70" />
                <span>Zero obligation scoping and technical evaluation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
