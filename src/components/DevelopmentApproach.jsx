import React from 'react';
import { 
  Target, Compass, Code, ShieldCheck, Sparkles, 
  ArrowRight, CheckCircle2, GitPullRequest 
} from 'lucide-react';
import { developmentSteps } from '../data/portfolioData';

export default function DevelopmentApproach() {
  const iconComponents = {
    Target, Compass, Code, ShieldCheck, Sparkles
  };

  return (
    <section id="approach" className="py-24 bg-[#080C16] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
            <GitPullRequest className="w-3.5 h-3.5" />
            <span>Structured Engineering Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            How I Approach Development
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            A disciplined, step-by-step workflow focused on building reliable, maintainable software and practical solutions.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline Visual Cards */}
        <div className="relative">
          {/* Subtle connecting line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500/10 via-indigo-500/40 to-indigo-500/10 -translate-y-8 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {developmentSteps.map((stepItem, index) => {
              const Icon = iconComponents[stepItem.icon] || Target;
              return (
                <div 
                  key={stepItem.step}
                  className="p-6 rounded-2xl bg-[#0D1322] border border-white/10 hover:border-indigo-500/40 transition-all hover:-translate-y-1 group flex flex-col justify-between shadow-lg shadow-black/20"
                >
                  <div>
                    {/* Step indicator & Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-black font-mono text-indigo-400/80 group-hover:text-indigo-300 transition-colors">
                        {stepItem.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-950/60 transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3 className="text-base font-bold text-white font-display mb-2">
                      {stepItem.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {stepItem.desc}
                    </p>
                  </div>

                  {/* Deliverables Footer */}
                  <div className="pt-3 border-t border-white/5 space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                      Deliverable:
                    </span>
                    <span className="text-[11px] font-mono text-indigo-300/90 block">
                      {stepItem.deliverables}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Value Guarantee Notice */}
        <div className="mt-14 p-5 rounded-2xl bg-gradient-to-r from-indigo-950/30 to-slate-900/40 border border-indigo-500/20 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Clean Code & Complete Transparency</div>
              <div className="text-xs text-slate-400">Clear communication at every stage of the project lifecycle.</div>
            </div>
          </div>
          <span className="text-xs font-mono text-indigo-300 bg-indigo-500/10 px-3 py-1.5 rounded-lg border border-indigo-500/20 shrink-0">
            Fiverr Ready Workflow
          </span>
        </div>
      </div>
    </section>
  );
}
