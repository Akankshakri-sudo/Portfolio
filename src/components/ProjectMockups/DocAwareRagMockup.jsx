import React, { useState } from 'react';
import { 
  FileText, Search, Database, Network, ArrowRight, 
  Sparkles, CheckCircle2, Globe, Layers, AlertCircle 
} from 'lucide-react';

export default function DocAwareRagMockup({ interactive = true }) {
  const [selectedQueryIndex, setSelectedQueryIndex] = useState(0);

  const sampleQueries = [
    {
      q: "What is the token expiration and refresh strategy in the security specification?",
      route: "DOCUMENT_VECTOR_SEARCH",
      topSimilarity: "0.914",
      matchedChunk: "Chunk #37 (Page 14, Section 4.2: Auth & Token Lifecycle)",
      excerpt: "...access tokens are minted with an asymmetric RS256 algorithm and expire strictly after 15 minutes. Refresh tokens possess a 7-day sliding window stored with hashed rotation tokens in Redis/PostgreSQL...",
      citation: "[Security_Spec_v2.pdf • §4.2, p.14]",
      groundedAnswer: "According to Section 4.2 (p. 14), access tokens expire strictly after 15 minutes and utilize RS256 signing. Refresh tokens have a 7-day sliding window with automatic rotation to prevent replay attacks.",
      validation: "Pydantic: Validated Grounded Response",
      source: "ChromaDB Vector Store"
    },
    {
      q: "What were the latest security vulnerabilities reported in Python 3.12 this month?",
      route: "WEB_SEARCH_FALLBACK",
      topSimilarity: "0.412 (Below 0.75 Threshold)",
      matchedChunk: "No high-confidence document chunks found.",
      excerpt: "LangGraph Router evaluated vector distance and determined internal documents do not contain current external release intelligence. Invoked DuckDuckGo / Tavily fallback search node...",
      citation: "[DuckDuckGo Fallback • Python.org Security Advisory]",
      groundedAnswer: "The uploaded specification does not cover external Python 3.12 CVE advisories. Falling back to real-time search: CVE-2024-XXXX was addressed in the recent micro release resolving tarfile path traversals.",
      validation: "Web Fallback Grounded",
      source: "DuckDuckGo / Tavily Search API"
    }
  ];

  const current = sampleQueries[selectedQueryIndex];

  return (
    <div className="w-full bg-[#080E1C] rounded-xl border border-cyan-500/20 overflow-hidden shadow-2xl text-xs md:text-sm font-sans select-none">
      {/* Top Banner Notice */}
      <div className="bg-cyan-950/60 border-b border-cyan-500/20 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-cyan-300 text-[11px] font-medium">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>VISUAL CONCEPT &bull; Doc-Aware RAG Knowledge Pipeline</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-cyan-300/80 font-mono">
          <span>LangChain &bull; ChromaDB &bull; LangGraph &bull; Pydantic</span>
        </div>
      </div>

      <div className="p-4 md:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Side: Document Vector Store & LangGraph Flow */}
        <div className="lg:col-span-5 space-y-3">
          {/* Document Ingestion Card */}
          <div className="p-3 rounded-lg bg-slate-900/80 border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-slate-300 font-medium">
              <span className="flex items-center gap-1.5 text-white">
                <FileText className="w-3.5 h-3.5 text-cyan-400" /> Ingested Knowledge Base
              </span>
              <span className="text-[10px] text-cyan-400 font-mono bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">
                ChromaDB
              </span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-white/5 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-300 font-bold text-xs">
                PDF
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-white font-medium text-xs truncate">Security_Spec_v2.pdf</div>
                <div className="text-[10px] text-slate-400 flex items-center gap-2 font-mono">
                  <span>24 Pages</span> &bull; <span>128 Chunks</span> &bull; <span>768-dim</span>
                </div>
              </div>
            </div>
          </div>

          {/* LangGraph Stateful Node Visualizer */}
          <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5 space-y-2">
            <div className="text-[11px] font-semibold text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Network className="w-3.5 h-3.5 text-indigo-400" /> LangGraph Decision State
              </span>
              <span className="text-[9px] font-mono text-slate-400">Adaptive RAG</span>
            </div>
            
            <div className="space-y-1.5 text-[10px] font-mono">
              <div className="flex items-center justify-between p-1.5 rounded bg-slate-950 border border-white/5">
                <span className="text-slate-400">Route Selected:</span>
                <span className={`font-semibold ${current.route === 'DOCUMENT_VECTOR_SEARCH' ? 'text-cyan-400' : 'text-amber-400'}`}>
                  {current.route}
                </span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded bg-slate-950 border border-white/5">
                <span className="text-slate-400">Cosine Similarity:</span>
                <span className="text-white font-bold">{current.topSimilarity}</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded bg-slate-950 border border-white/5">
                <span className="text-slate-400">Response Guard:</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" /> Pydantic Validated
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Query Switcher Buttons */}
          <div className="space-y-1.5">
            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">
              Simulate Pipeline Test Cases:
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => interactive && setSelectedQueryIndex(0)}
                className={`p-2 rounded text-left transition-all text-[10px] border ${
                  selectedQueryIndex === 0
                    ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                    : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <div className="font-semibold truncate">Test 1: Doc Hit</div>
                <div className="text-[9px] text-slate-500">Retrieves from PDF</div>
              </button>
              <button
                onClick={() => interactive && setSelectedQueryIndex(1)}
                className={`p-2 rounded text-left transition-all text-[10px] border ${
                  selectedQueryIndex === 1
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                    : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <div className="font-semibold truncate">Test 2: Web Fallback</div>
                <div className="text-[9px] text-slate-500">Triggers DuckDuckGo</div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Question & Context Grounded Answer */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-3 bg-slate-950/80 p-3.5 rounded-lg border border-cyan-500/20">
          {/* Query Bar */}
          <div>
            <div className="text-[10px] text-cyan-400 font-mono mb-1 flex items-center gap-1">
              <Search className="w-3 h-3" /> USER PROMPT
            </div>
            <div className="p-2 rounded bg-slate-900 border border-white/10 text-white font-medium text-xs">
              "{current.q}"
            </div>
          </div>

          {/* Retrieved Chunk Context Snippet */}
          <div>
            <div className="text-[10px] text-slate-400 font-mono mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Database className="w-3 h-3 text-cyan-400" /> RETRIEVED CHUNK CONTEXT
              </span>
              <span className="text-cyan-300">{current.matchedChunk}</span>
            </div>
            <div className="p-2 rounded bg-slate-900/70 border border-cyan-500/20 text-slate-300 text-[11px] font-mono leading-relaxed">
              {current.excerpt}
            </div>
          </div>

          {/* Synthesized Response */}
          <div className="p-3 rounded-lg bg-gradient-to-r from-cyan-950/40 to-blue-950/30 border border-cyan-500/30 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-cyan-300 flex items-center gap-1 font-semibold">
                <Sparkles className="w-3 h-3 text-cyan-400" /> GROUNDED AI SYNTHESIS
              </span>
              <span className="text-slate-400">{current.citation}</span>
            </div>
            <p className="text-white text-xs leading-relaxed font-sans">
              {current.groundedAnswer}
            </p>
            <div className="flex items-center justify-between text-[9px] text-slate-400 pt-1 border-t border-cyan-500/15">
              <span>Source: <strong className="text-slate-200">{current.source}</strong></span>
              <span className="text-emerald-400 font-mono">{current.validation}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
