import React from 'react';
import { 
  Github, GitBranch, Star, ExternalLink, Code2, 
  Terminal, ArrowUpRight, FolderGit2 
} from 'lucide-react';
import { githubRepositories, personalInfo } from '../data/portfolioData';

export default function GithubSection() {
  return (
    <section id="github" className="py-20 bg-[#080C16] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Open Source & Repositories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Code & Repositories
            </h2>
            <p className="mt-2 text-slate-400 text-sm max-w-xl">
              Explore the underlying codebases, schemas, and implementations on GitHub.
            </p>
          </div>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-white/10 hover:border-indigo-500/40 text-xs font-mono font-medium transition-all shadow-md self-start md:self-auto"
          >
            <Github className="w-4 h-4" />
            <span>@Akankshakri-sudo Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {githubRepositories.map((repo, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-[#0D1322] border border-white/10 hover:border-indigo-500/40 transition-all hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Code2 className="w-4 h-4" />
                    <span className="font-bold text-white text-base font-display group-hover:text-indigo-300 transition-colors">
                      {repo.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {repo.stars}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {repo.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {repo.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Repo Footer */}
              <div className="pt-4 mt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  {repo.language}
                </span>

                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>View Repository</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
