import React, { useEffect } from 'react';
import { 
  X, Github, ExternalLink, ShieldCheck, CheckCircle2, 
  Layers, Database, ArrowRight, AlertTriangle, Code2, 
  Check, Cpu, GitBranch, Lightbulb 
} from 'lucide-react';
import AutoApexMockup from './ProjectMockups/AutoApexMockup';
import CereviaMockup from './ProjectMockups/CereviaMockup';
import DocAwareRagMockup from './ProjectMockups/DocAwareRagMockup';
import SkillSwapMockup from './ProjectMockups/SkillSwapMockup';

export default function ProjectModal({ project, onClose, onContactClick }) {
  useEffect(() => {
    // Prevent background scrolling while modal is open
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl bg-[#090D18] rounded-2xl border border-white/10 shadow-2xl overflow-hidden my-auto text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header Bar */}
        <div className="sticky top-0 z-30 px-6 py-4 bg-[#080B14]/95 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              {project.badge}
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline-block font-mono">
              Role: <strong className="text-slate-200">{project.role}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={project.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/10 transition-colors"
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 md:p-10 space-y-12 max-h-[85vh] overflow-y-auto">
          {/* 1. Cover & Title Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
              <span>{project.category}</span> &bull; <span>{project.statusNote}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-display tracking-tight">
              {project.title}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
              {project.overview}
            </p>
          </div>

          {/* 2. Visual Concept Mockup Showcase */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span>Interactive Visual Concept & System Preview</span>
              </h2>
              <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                Development Prototype
              </span>
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 shadow-xl">
              {renderMockup(project.mockupType)}
            </div>
            <p className="text-[11px] text-slate-400 font-mono text-center">
              Illustrated concept representing frontend views, data structures, and state transitions tested against backend endpoints.
            </p>
          </div>

          {/* 3. Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Problem Statement */}
            <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/20 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-semibold font-display text-base">
                <AlertTriangle className="w-4 h-4" />
                <span>Problem Statement</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            {/* Engineered Solution */}
            <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold font-display text-base">
                <CheckCircle2 className="w-4 h-4" />
                <span>Architectural Solution</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* 4. Architecture Diagram & Data Flow */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0C1222] border border-white/10 space-y-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <span>Architecture & Data Flow</span>
                </h3>
                <p className="text-xs text-slate-400">Structured system separation and execution pipelines</p>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                Layered MVC / Service-Repository
              </span>
            </div>

            {/* Architecture Layers Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.architecture.layers.map((layer, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-white/5 space-y-2 relative">
                  <div className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
                    Layer 0{idx + 1}
                  </div>
                  <div className="font-semibold text-white text-sm">{layer.name}</div>
                  <div className="text-xs font-mono text-indigo-300">{layer.tech}</div>
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">
                    {layer.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Visual Data Flow Arrow */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="text-slate-500">Pipeline Flow:</span>
              <span className="text-indigo-300 font-semibold">{project.architecture.flow}</span>
            </div>
          </div>

          {/* 5. Key Features */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <Check className="w-4 h-4 text-indigo-400" />
              <span>Key Implemented Features</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-900/50 border border-white/5 flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Technology Stack Used */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <Cpu className="w-4 h-4 text-indigo-400" />
              <span>Technology Stack & Modules</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span 
                  key={t}
                  className="px-3 py-1.5 text-xs font-mono rounded-lg bg-indigo-950/50 border border-indigo-500/20 text-indigo-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* 7. My Contributions */}
          <div className="p-6 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 space-y-4">
            <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-indigo-400" />
              <span>My Contributions (Role: {project.role})</span>
            </h3>
            <div className="space-y-2">
              {project.contributions.map((c, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0"></span>
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 8. Technical Challenges & Solutions */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>Engineering Challenges Overcome</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.challenges.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/70 border border-white/5 space-y-2">
                  <div className="text-xs font-semibold text-rose-300 font-mono">
                    Challenge: {item.challenge}
                  </div>
                  <div className="text-xs text-slate-300 leading-relaxed border-t border-white/5 pt-2">
                    <strong className="text-emerald-400 font-mono">Resolution: </strong>
                    {item.resolution}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Call to Action */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-900 border border-indigo-500/20 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-white font-bold text-base font-display">Need a similar backend or API architecture?</div>
              <div className="text-xs text-slate-400">Let's discuss requirements, database schemas, and clean REST implementation.</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onContactClick();
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-indigo-600/30 cursor-pointer"
              >
                Inquire About Project
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-white/10 text-xs sm:text-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
