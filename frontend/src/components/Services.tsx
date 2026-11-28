import React from "react";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { Globe, Image as ImageIcon, Sparkles, Workflow, ArrowUpRight, Check } from "lucide-react";

export const Services: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case "web-dev":
        return <Globe className="w-5 h-5 stroke-[1.5]" />;
      case "poster-design":
        return <ImageIcon className="w-5 h-5 stroke-[1.5]" />;
      case "branding":
        return <Sparkles className="w-5 h-5 stroke-[1.5]" />;
      case "automation":
        return <Workflow className="w-5 h-5 stroke-[1.5]" />;
      default:
        return <Globe className="w-5 h-5 stroke-[1.5]" />;
    }
  };

  return (
    <section id="services" className="py-24 md:py-32 relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111215] border border-white/[0.08] text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">
            <span>Capabilities &amp; Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display text-white">
            Core service capabilities engineered for high-growth operations.
          </h2>
          <p className="text-base text-[#9CA3AF] leading-relaxed">
            Every engagement delivers bespoke execution, strict quality standards, and immediate production readiness.
          </p>
        </div>

        {/* 4-Card Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {siteConfig.services.map((service) => {
            const message = siteConfig.whatsappMessages[service.whatsappKey as keyof typeof siteConfig.whatsappMessages] || siteConfig.whatsappMessages.generalInquiry;
            const inquiryUrl = getWhatsAppUrl(message);

            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-[#111215] border border-white/[0.08] p-8 flex flex-col justify-between transition-all duration-300 hover:border-white/[0.22] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
              >
                {/* Top Subtle Border Highlight on hover */}
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-white/[0.2] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Service Number & Icon Row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#16181D] border border-white/[0.1] flex items-center justify-center text-white group-hover:border-white/30 transition-colors">
                      {getIcon(service.id)}
                    </div>
                    <span className="font-mono text-sm text-white/30 font-semibold tracking-wider">
                      {service.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white tracking-tight mb-3 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Concrete Deliverables List */}
                  <div className="space-y-2.5 pt-4 border-t border-white/[0.06] mb-8">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF]/70 mb-2">
                      Key Deliverables
                    </div>
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#9CA3AF]">
                        <Check className="w-3.5 h-3.5 stroke-[1.5] text-white/80 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Inquire on WhatsApp Link */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <a
                    href={inquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white group-hover:text-white/90 hover:underline tracking-tight"
                  >
                    <span>Inquire on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
