import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const contactWhatsAppUrl = getWhatsAppUrl(siteConfig.whatsappMessages.generalInquiry);

  return (
    <footer className="border-t border-white/[0.08] bg-[#080808] py-16 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/[0.06]">
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-[#111215] border border-white/[0.12] flex items-center justify-center p-1">
                <Image
                  src={siteConfig.brandLogo}
                  alt={siteConfig.brandName}
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
              <span className="text-base font-semibold tracking-display text-white">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
              Engineering high-converting digital web systems, brand identity, and scalable enterprise workflow automation.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
              Navigation
            </div>
            <ul className="space-y-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & WhatsApp Column */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
              Direct Inquiries
            </div>
            <div className="text-sm text-[#9CA3AF]">
              Instant access via WhatsApp for new client scoping and technical consultations.
            </div>
            <div className="pt-2">
              <a
                href={contactWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:underline"
              >
                <span>+91 94897 64586</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Executive Dark Architecture</span>
            <span className="text-white/[0.2]">&bull;</span>
            <span>Vercel Edge Deployment Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
