import React from 'react';
import { 
  Terminal, Server, Workflow, Database, Sparkles, 
  Wrench, ArrowRight, CheckCircle2, ShoppingBag 
} from 'lucide-react';
import { services } from '../data/portfolioData';

export default function ServicesSection({ onSelectService }) {
  const iconComponents = {
    Terminal, Server, Workflow, Database, Sparkles, Wrench
  };

  return (
    <section id="services" className="py-24 bg-[#090D18] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Fiverr Freelance Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            Services I Offer
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Practical development services tailored for founders, businesses, and developers looking for dependable Python, backend, and API solutions.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => {
            const Icon = iconComponents[srv.icon] || Server;
            return (
              <div
                key={srv.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#0D1322] border border-white/10 hover:border-indigo-500/40 transition-all hover:-translate-y-1 group flex flex-col justify-between shadow-xl shadow-black/20"
              >
                <div className="space-y-4">
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-900/60 to-slate-900 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-105 group-hover:text-indigo-300 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {srv.badge}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div>
                    <span className="text-[11px] font-mono text-indigo-400 block mb-1">
                      {srv.category}
                    </span>
                    <h3 className="text-lg font-bold text-white font-display group-hover:text-indigo-300 transition-colors">
                      {srv.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {srv.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="pt-2 border-t border-white/5 space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                      Included Deliverables:
                    </span>
                    <div className="space-y-1.5">
                      {srv.deliverables.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Popular For & Action Button */}
                <div className="pt-5 mt-4 border-t border-white/5 space-y-3">
                  <div className="text-[11px] text-slate-400 font-mono">
                    <span className="text-slate-500">Best for: </span>
                    <span>{srv.popularFor}</span>
                  </div>

                  <button
                    onClick={() => onSelectService(srv)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-indigo-600 text-slate-200 hover:text-white border border-white/10 hover:border-indigo-500 text-xs font-semibold font-sans transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
                  >
                    <span>{srv.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
