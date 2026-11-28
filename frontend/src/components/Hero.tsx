import React from "react";
import Link from "next/link";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { HeroShowcase } from "./HeroShowcase";
import { ArrowUpRight, ArrowDown, Sparkles, Check } from "lucide-react";

export const Hero: React.FC = () => {
  const startProjectUrl = getWhatsAppUrl(siteConfig.whatsappMessages.startProject);

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8 z-10">
            {/* Architectural Status Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111215] border border-white/[0.1] text-xs font-medium text-[#9CA3AF]">
              <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
              <span className="tracking-wide">Executive Agency &amp; Automation Lab</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-display text-white leading-[1.08]">
              We build digital systems that scale your business.
            </h1>

            {/* Grounded Subheadline */}
            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-xl font-normal leading-relaxed">
              Addion Business Solutions engineers high-converting websites, bespoke brand identity systems, and custom n8n workflow automations—eliminating manual operational waste so your enterprise scales with precision.
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={startProjectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#080808] font-semibold text-sm tracking-tight transition-all duration-200 hover:bg-neutral-200 hover:shadow-[0_0_28px_rgba(255,255,255,0.22)] active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
              </a>

              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors duration-200 group"
              >
                <span>Explore Services</span>
                <ArrowDown className="w-3.5 h-3.5 stroke-[1.5] group-hover:translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Proof Badges / Capabilities Strip */}
            <div className="pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-6">
              <div>
                <div className="text-xl font-bold text-white tracking-tight font-mono">100%</div>
                <div className="text-xs text-[#9CA3AF] mt-0.5">Bespoke Architecture</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white tracking-tight font-mono">24/7</div>
                <div className="text-xs text-[#9CA3AF] mt-0.5">Automated Workflows</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white tracking-tight font-mono">0ms</div>
                <div className="text-xs text-[#9CA3AF] mt-0.5">Manual Routing Delay</div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Perspectival Interface Showcase */}
          <div className="lg:col-span-5 relative">
            <HeroShowcase />
          </div>
        </div>
      </div>
    </section>
  );
};
