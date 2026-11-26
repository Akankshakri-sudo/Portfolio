import React from 'react';
import { Terminal, Github, Linkedin, ArrowUp, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070D] border-t border-white/5 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Brand & Title */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white text-base tracking-tight font-display">
                Akanksha Kumari
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                Software Developer | Python | Backend | AI
              </div>
            </div>
          </div>

          {/* Social Links & Back to top */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-white/20 text-slate-400 hover:text-white transition-all flex items-center gap-2 font-mono text-xs"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-white/20 text-slate-400 hover:text-white transition-all flex items-center gap-2 font-mono text-xs"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-indigo-500/40 text-slate-400 hover:text-white transition-all flex items-center gap-1.5 font-mono text-xs cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline">Top</span>
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left font-mono text-[11px] text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Akanksha Kumari &bull; All project concepts documented as technical case studies.
          </div>
          <div className="text-indigo-300/80">
            "Designed and built with curiosity, creativity, and code."
          </div>
        </div>
      </div>
    </footer>
  );
}
