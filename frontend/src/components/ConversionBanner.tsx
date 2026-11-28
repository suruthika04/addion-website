import React from "react";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { MessageSquare, ArrowUpRight } from "lucide-react";

export const ConversionBanner: React.FC = () => {
  const chatWhatsAppUrl = getWhatsAppUrl(siteConfig.whatsappMessages.generalInquiry);

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="relative rounded-3xl bg-[#111215] border border-white/[0.12] p-10 sm:p-16 md:p-20 overflow-hidden shadow-2xl">
          {/* Subtle Concentric Radial Contour Lines */}
          <svg
            className="absolute -top-32 -right-32 w-[600px] h-[600px] opacity-[0.18] pointer-events-none select-none"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="100" stroke="rgba(255, 255, 255, 0.16)" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="300" cy="300" r="180" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
            <circle cx="300" cy="300" r="260" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" strokeDasharray="3 7" />
          </svg>

          {/* Background Ambient Radial Frame */}
          <div className="absolute inset-0 radial-contour-frame pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16181D] border border-white/[0.1] text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">
              <span>Direct Engagement</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-display text-white leading-tight">
              Ready to streamline your brand and operations?
            </h2>

            <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
              Initiate a direct conversation with our team on WhatsApp. Discuss project scope, turnaround timelines, and architecture requirements with zero friction.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href={chatWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#080808] font-semibold text-sm tracking-tight transition-all duration-200 hover:bg-neutral-200 hover:shadow-[0_0_28px_rgba(255,255,255,0.22)] active:scale-[0.98]"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
              </a>

              <a
                href={chatWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#9CA3AF] hover:text-white font-mono transition-colors"
              >
                <span>Direct WhatsApp: +91 94897 64586 (Suruthika C D)</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
