"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { ArrowUpRight, Award, Shield, User } from "lucide-react";

export const Founder: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const connectFounderUrl = getWhatsAppUrl(siteConfig.whatsappMessages.connectFounder);

  return (
    <section id="founder" className="py-24 md:py-32 relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111215] border border-white/[0.08] text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">
            <span>Leadership &amp; Craft</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display text-white">
            Meet the Founder
          </h2>
          <p className="text-base text-[#9CA3AF] leading-relaxed">
            Bridging technical engineering and deliberate design to build high-performance business systems.
          </p>
        </div>

        {/* Two-Column Founder Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[420px]">
              {/* Subtle back decorative frame */}
              <div className="absolute -inset-2 rounded-2xl border border-white/[0.06] -z-10 bg-[#080808]" />

              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#111215] shadow-2xl group">
                {!imgError ? (
                  <Image
                    src={siteConfig.founder.image}
                    alt={siteConfig.founder.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-top contrast-[1.02] brightness-100 transition-all duration-700 group-hover:scale-105"
                    priority
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#111215] text-center">
                    <div className="w-20 h-20 rounded-full bg-[#16181D] border border-white/[0.12] flex items-center justify-center text-white/80 mb-4">
                      <User className="w-8 h-8 stroke-[1.5]" />
                    </div>
                    <div className="text-lg font-bold text-white mb-1">{siteConfig.founder.name}</div>
                    <div className="text-xs text-[#9CA3AF]">{siteConfig.founder.title}</div>
                  </div>
                )}

                {/* Subtle dark vignette overlay for editorial tone */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay Info Tag */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#080808]/80 backdrop-blur-md border border-white/[0.1] flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white tracking-tight">
                      {siteConfig.founder.name}
                    </div>
                    <div className="text-xs text-[#9CA3AF]">
                      {siteConfig.founder.title}
                    </div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Narrative & Credentials */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-2">
                Executive Profile
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                {siteConfig.founder.name}
              </h3>
              <p className="text-sm font-medium text-white/80 mb-6">
                {siteConfig.founder.title} &bull; Addion Business Solutions
              </p>

              {/* Bio Paragraphs */}
              <div className="space-y-4 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                {siteConfig.founder.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Founder Philosophy Callout */}
            <div className="p-6 rounded-xl bg-[#111215] border-l-2 border-l-white border-y border-r border-white/[0.08]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-white/60 mb-2">
                Guiding Philosophy
              </div>
              <blockquote className="text-sm text-white/90 italic leading-relaxed">
                &ldquo;{siteConfig.founder.philosophy}&rdquo;
              </blockquote>
            </div>

            {/* Credentials / Focus Areas Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {siteConfig.founder.credentials.map((cred, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#111215] border border-white/[0.08]">
                  <div className="text-xs font-mono text-[#9CA3AF] uppercase tracking-wider mb-1">
                    {cred.label}
                  </div>
                  <div className="text-xs font-medium text-white tracking-tight">
                    {cred.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Connect with Founder CTA */}
            <div className="pt-2">
              <a
                href={connectFounderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#080808] font-semibold text-xs tracking-tight transition-all duration-200 hover:bg-neutral-200 hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] active:scale-[0.98]"
              >
                <span>Connect with the Founder</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
