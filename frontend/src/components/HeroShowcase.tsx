import React from "react";
import Image from "next/image";
import { Activity, CheckCircle2, GitFork, Layers, Zap, ArrowRight, ShieldCheck } from "lucide-react";

export const HeroShowcase: React.FC = () => {
  return (
    <div className="relative w-full max-w-[580px] mx-auto perspective-container">
      {/* Subtle ambient backglow */}
      <div className="absolute inset-0 bg-white/[0.02] rounded-3xl blur-2xl transform scale-95" />

      {/* Main 3D Tilted Card Stack */}
      <div className="tilted-mockup relative space-y-4">
        {/* Top Floating Mini Metric Pill */}
        <div className="flex justify-end pr-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111215]/90 border border-white/[0.12] backdrop-blur-md shadow-xl text-[11px] text-[#9CA3AF]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white font-medium">Production Node</span>
            <span className="text-white/[0.3]">&bull;</span>
            <span>99.98% Uptime</span>
          </div>
        </div>

        {/* Primary Enterprise Automation & Workflow Node Card (n8n Interface Mockup) */}
        <div className="rounded-2xl bg-[#111215] border border-white/[0.08] p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden group hover:border-white/[0.16] transition-colors">
          {/* Subtle card top gloss */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.18] to-transparent" />

          {/* Header Row */}
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#16181D] border border-white/[0.1] flex items-center justify-center text-white">
                <GitFork className="w-4 h-4 stroke-[1.5]" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white tracking-tight flex items-center gap-2">
                  <span>n8n Enterprise Automation Pipeline</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/[0.06] text-white/80 font-mono">
                    v2.4
                  </span>
                </div>
                <div className="text-[11px] text-[#9CA3AF]">Lead Qualification & CRM Sync Dispatcher</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-white/90 bg-white/[0.05] px-2.5 py-1 rounded-full border border-white/[0.08]">
              <Zap className="w-3 h-3 stroke-[1.5] text-white" />
              <span>124ms</span>
            </div>
          </div>

          {/* Workflow Interactive Nodes Mockup */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 relative">
            {/* Step 1 */}
            <div className="rounded-xl bg-[#16181D] border border-white/[0.08] p-3.5 relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-[#9CA3AF] font-mono">Trigger</span>
                <span className="w-2 h-2 rounded-full bg-white/60" />
              </div>
              <div className="text-xs font-medium text-white mb-1">WhatsApp Webhook</div>
              <div className="text-[10px] text-[#9CA3AF]">Payload Ingest & Parser</div>
            </div>

            {/* Step 2 */}
            <div className="rounded-xl bg-[#16181D] border border-white/[0.08] p-3.5 relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-[#9CA3AF] font-mono">Process</span>
                <Activity className="w-2.5 h-2.5 text-white/60" />
              </div>
              <div className="text-xs font-medium text-white mb-1">Intent Classification</div>
              <div className="text-[10px] text-[#9CA3AF]">Field Validation Rules</div>
            </div>

            {/* Step 3 */}
            <div className="rounded-xl bg-[#16181D] border border-white/[0.08] p-3.5 relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-[#9CA3AF] font-mono">Action</span>
                <CheckCircle2 className="w-2.5 h-2.5 text-white" />
              </div>
              <div className="text-xs font-medium text-white mb-1">CRM Sync & Alert</div>
              <div className="text-[10px] text-[#9CA3AF]">Instant Client Routing</div>
            </div>
          </div>

          {/* Pipeline Execution Telemetry Footer */}
          <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#9CA3AF]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-white/80">Active Orchestration</span>
            </div>
            <div className="font-mono text-[11px] text-white/60">24/7 Automated Execution</div>
          </div>
        </div>

        {/* Secondary Overlapping Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Card 2: Performance & High-Converting Metrics */}
          <div className="rounded-2xl bg-[#111215] border border-white/[0.08] p-5 shadow-xl relative overflow-hidden hover:border-white/[0.16] transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-wider">Web Speed Index</span>
              <ShieldCheck className="w-4 h-4 stroke-[1.5] text-white/70" />
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-3xl font-bold tracking-display text-white">99/100</span>
              <span className="text-xs text-white/70 font-mono">Lighthouse</span>
            </div>
            <div className="space-y-1.5 text-[11px] text-[#9CA3AF]">
              <div className="flex justify-between">
                <span>Time to First Byte (TTFB)</span>
                <span className="text-white font-mono">54ms</span>
              </div>
              <div className="w-full bg-[#16181D] h-1.5 rounded-full overflow-hidden">
                <div className="bg-white h-full rounded-full w-[96%]" />
              </div>
            </div>
          </div>

          {/* Card 3: Brand Identity & Vector Architecture */}
          <div className="rounded-2xl bg-[#111215] border border-white/[0.08] p-5 shadow-xl relative overflow-hidden hover:border-white/[0.16] transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-wider">Design System</span>
              <Layers className="w-4 h-4 stroke-[1.5] text-white/70" />
            </div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-black border border-white/20" title="Obsidian #080808" />
                <div className="w-6 h-6 rounded bg-[#111215] border border-white/20" title="Slate #111215" />
                <div className="w-6 h-6 rounded bg-neutral-600 border border-white/20" title="Silver #9CA3AF" />
                <div className="w-6 h-6 rounded bg-white" title="Pure White #FFFFFF" />
              </div>
              <div className="relative w-7 h-7 rounded-md bg-[#080808] border border-white/[0.12] p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Addion Emblem"
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
            </div>
            <div className="text-[11px] text-[#9CA3AF] leading-snug">
              Precise geometric grid, vector typography lockups, and high-impact digital print assets.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
