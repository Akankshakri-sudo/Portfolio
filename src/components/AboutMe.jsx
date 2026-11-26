import React from 'react';
import { 
  Server, Code, Network, Brain, Database, CheckCircle2, 
  Terminal, ShieldCheck, Cpu, Lightbulb, GraduationCap 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function AboutMe() {
  const iconMap = {
    "Backend Engineering": Server,
    "Python Development": Code,
    "REST APIs": Network,
    "AI Integration": Brain,
    "Database Systems": Database,
    "Software Testing": ShieldCheck,
  };

  return (
    <section id="about" className="py-20 bg-[#090D17]/80 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Developer Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
            {personalInfo.aboutHeading}
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Narrative, Mindset & Strengths */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1322] border border-white/10 shadow-xl space-y-4">
              <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
                <span>Who I Am</span>
                <span className="text-xs font-mono font-normal text-slate-400 bg-white/5 px-2 py-0.5 rounded">CSE Student &bull; Builder</span>
              </h3>
              
              {personalInfo.aboutText.map((paragraph, idx) => (
                <p key={idx} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-2 border-t border-white/5">
                <p className="text-xs text-indigo-300/90 font-mono italic">
                  "I believe the best software is not the most convoluted one, but the one that solves problems reliably with clean architecture and clear data flow."
                </p>
              </div>
            </div>

            {/* Core Strengths Checklist */}
            <div className="p-6 rounded-2xl bg-[#0D1322]/80 border border-white/5">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 font-mono mb-4 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <span>Core Engineering Strengths</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {personalInfo.strengths.map((strength, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Focus Areas Cards */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-lg font-bold text-white font-display mb-2 flex items-center justify-between">
              <span>Primary Technical Focus Areas</span>
              <span className="text-xs text-slate-400 font-mono font-normal">What I build daily</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {personalInfo.focusAreas.map((area, index) => {
                const IconComponent = iconMap[area.title] || Cpu;
                return (
                  <div 
                    key={index} 
                    className="p-4 rounded-xl bg-[#0D1322] border border-white/5 hover:border-indigo-500/30 transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-indigo-950/70 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h4 className="font-semibold text-white text-sm mb-1 group-hover:text-indigo-300 transition-colors">
                      {area.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Practical Project Assurance Note */}
            <div className="p-4 rounded-xl bg-slate-900/50 border border-indigo-500/10 text-xs text-slate-400 flex items-center gap-3">
              <Terminal className="w-5 h-5 text-indigo-400 shrink-0" />
              <span>
                All projects in this portfolio are actual engineering codebases and architectures I designed and coded. No inflated numbers or fabricated claims.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
