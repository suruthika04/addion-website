import React from "react";
import { siteConfig } from "@/data/siteConfig";

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 md:py-32 relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111215] border border-white/[0.08] text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">
            <span>Execution Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display text-white">
            How we work: from requirements to production deployment.
          </h2>
          <p className="text-base text-[#9CA3AF] leading-relaxed">
            A structured, transparent three-stage execution pipeline focused on velocity, precision, and reliable handovers.
          </p>
        </div>

        {/* 3-Step Horizontal Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {siteConfig.processSteps.map((step, idx) => (
            <div
              key={step.step}
              className="relative p-8 rounded-2xl bg-[#111215] border border-white/[0.08] flex flex-col justify-between group hover:border-white/[0.2] transition-colors"
            >
              <div>
                {/* Step Number with crisp line */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-2xl font-bold font-mono text-white tracking-wider">
                    {step.step}.
                  </span>
                  <span className="w-10 h-[1px] bg-white/[0.2] group-hover:w-16 transition-all duration-300" />
                </div>

                {/* Step Title & Description */}
                <h3 className="text-xl font-bold text-white tracking-tight mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Bottom Stage Status */}
              <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#9CA3AF]">
                <span className="font-mono text-white/50">Stage {idx + 1} of 3</span>
                <span className="text-white/80 font-medium">Verified Handshake</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
