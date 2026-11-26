import React, { useState } from 'react';
import { 
  ExternalLink, Github, ArrowRight, Layers, Sparkles, 
  Database, ShieldCheck, Terminal, Cpu, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import AutoApexMockup from './ProjectMockups/AutoApexMockup';
import CereviaMockup from './ProjectMockups/CereviaMockup';
import DocAwareRagMockup from './ProjectMockups/DocAwareRagMockup';
import SkillSwapMockup from './ProjectMockups/SkillSwapMockup';

export default function FeaturedProjects({ onSelectProject }) {
  const [activeTab, setActiveTab] = useState('ALL');

  const renderMockup = (mockupType) => {
    switch (mockupType) {
      case 'automotive-dashboard':
        return <AutoApexMockup interactive={true} />;
      case 'wellness-platform':
        return <CereviaMockup interactive={true} />;
      case 'rag-interface':
        return <DocAwareRagMockup interactive={true} />;
      case 'community-platform':
        return <SkillSwapMockup interactive={true} />;
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#080B14] relative border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Case Studies & Systems</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            Featured Projects
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Engineered software systems showcasing backend architectures, RESTful API design, database integrity, and practical AI implementations.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Honest Architecture Labeling Notice */}
        <div className="mb-12 p-3.5 rounded-xl bg-slate-900/60 border border-white/10 max-w-2xl mx-auto text-center text-xs text-slate-400">
          <span className="font-semibold text-slate-200">Engineering Transparency:</span> These projects represent functional development codebases and structured prototypes. Illustrated mockups are interactive visual concepts mapped to actual backend services.
        </div>

        {/* Projects Showcase Container */}
        <div className="space-y-20">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const isFeatured = project.id === 'autoapex';

            return (
              <div 
                key={project.id}
                className={`relative rounded-3xl p-6 sm:p-8 md:p-10 border transition-all duration-300 ${
                  isFeatured 
                    ? 'bg-gradient-to-b from-[#0F172A]/90 to-[#0A0F1D]/90 border-blue-500/30 shadow-2xl shadow-blue-950/30 ring-1 ring-blue-500/20' 
                    : 'bg-[#0C1220]/80 border-white/10 hover:border-white/20'
                }`}
              >
                {/* Featured project top pill */}
                {isFeatured && (
                  <div className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-mono font-semibold tracking-wider uppercase shadow-md shadow-blue-500/30 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>Featured Showcase Project</span>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  {/* Left (or Right) Content Info */}
                  <div className={`lg:col-span-5 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    {/* Category & Role */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        Role: <strong className="text-slate-200">{project.role}</strong>
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight leading-snug">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Key Highlights Bullet points */}
                    <div className="space-y-2 py-1">
                      <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Key Highlights:</div>
                      <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-300">
                        {project.features.slice(0, 4).map((f, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Architecture Flow Preview */}
                    <div className="p-3 rounded-lg bg-slate-950/80 border border-white/5 space-y-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Architecture Flow:
                      </span>
                      <p className="text-xs font-mono text-indigo-300">
                        {project.architecture.flow}
                      </p>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 8).map((tech) => (
                        <span 
                          key={tech}
                          className="px-2 py-0.5 text-[11px] font-mono rounded bg-white/5 border border-white/10 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 8 && (
                        <span className="px-2 py-0.5 text-[11px] font-mono rounded bg-indigo-500/10 text-indigo-300">
                          +{project.technologies.length - 8} more
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-indigo-600/25 flex items-center gap-2 group cursor-pointer"
                      >
                        <span>View Detailed Case Study</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>

                      <a
                        href={project.githubRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>

                  {/* Right (or Left) Interactive Visual Concept Mockup */}
                  <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative group">
                      {/* Glow backdrop */}
                      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500/20 via-purple-500/10 to-blue-500/20 blur-xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
                      
                      {/* Render Mockup Component */}
                      <div className="relative">
                        {renderMockup(project.mockupType)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
