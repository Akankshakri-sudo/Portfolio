import React, { useState } from 'react';
import { 
  Code2, Coffee, Binary, Database, Zap, Flame, 
  Layers, Atom, Gauge, Palette, FileCode, Layout, 
  HardDrive, Cpu, Brain, Network, Box, Sparkles, 
  GitBranch, Container, CheckCircle, Info 
} from 'lucide-react';
import { techStack } from '../data/portfolioData';

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const iconComponents = {
    Code2, Coffee, Binary, Database, Zap, Flame, 
    Layers, Atom, Gauge, Palette, FileCode, Layout, 
    HardDrive, Cpu, Brain, Network, Box, Sparkles, 
    GitBranch, Container
  };

  const categories = ['ALL', ...techStack.map(c => c.category)];

  const displayedCategories = selectedCategory === 'ALL'
    ? techStack
    : techStack.filter(c => c.category === selectedCategory);

  return (
    <section id="tech-stack" className="py-20 bg-[#080C16] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Core Tooling & Frameworks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
            My Tech Stack
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Technologies I actively use across my software projects, API architectures, and automation pipelines.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {cat === 'ALL' ? 'All Technologies' : cat}
            </button>
          ))}
        </div>

        {/* Tech Stack Grid by Category */}
        <div className="space-y-10">
          {displayedCategories.map((group) => (
            <div key={group.category} className="space-y-3">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-display">
                    {group.category}
                  </h3>
                  <p className="text-xs text-slate-400">{group.description}</p>
                </div>
                <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                  {group.items.length} Technologies
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {group.items.map((tech) => {
                  const Icon = iconComponents[tech.icon] || Code2;
                  return (
                    <div
                      key={tech.name}
                      className="p-3.5 rounded-xl bg-[#0D1322] border border-white/5 hover:border-indigo-500/30 transition-all hover:-translate-y-0.5 group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-indigo-300 group-hover:scale-105 transition-transform">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="font-semibold text-white text-sm block">
                              {tech.name}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">
                              {tech.level}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-normal pl-0.5 border-l-2 border-indigo-500/30 mt-2">
                        {tech.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Honest Stack Disclaimer */}
        <div className="mt-12 p-4 rounded-xl bg-slate-900/40 border border-white/5 max-w-2xl mx-auto flex items-start gap-3 text-xs text-slate-400">
          <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <span>
            <strong>Honest Capability Notice:</strong> I prioritize deep competence in Python backend engineering, REST API development, and AI integrations over surface-level exposure. Technologies listed represent libraries and tools I have actively written and implemented in project codebases.
          </span>
        </div>
      </div>
    </section>
  );
}
