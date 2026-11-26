import React, { useState } from 'react';
import { 
  Users, Repeat, BookOpen, GraduationCap, ArrowRight, 
  Search, CheckCircle2, MessageSquare, Shield, Clock, Coffee 
} from 'lucide-react';

export default function SkillSwapMockup({ interactive = true }) {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [proposals, setProposals] = useState([
    {
      id: 1,
      user: "Devon Miller",
      role: "Backend Student",
      offering: "Python & Task Automation",
      offeringCategory: "Python",
      seeking: "Java Spring Boot Architecture",
      seekingCategory: "Java",
      matchScore: "98% Match",
      status: "OPEN_PROPOSAL",
      sessions: "4 Sessions Completed",
      avatarBg: "bg-teal-600"
    },
    {
      id: 2,
      user: "Elena Rostova",
      role: "Database Specialist",
      offering: "PostgreSQL Query Optimization",
      offeringCategory: "Database",
      seeking: "React Component Lifecycle & Hooks",
      seekingCategory: "Frontend",
      matchScore: "92% Match",
      status: "CONNECTED",
      sessions: "6 Sessions Completed",
      avatarBg: "bg-blue-600"
    },
    {
      id: 3,
      user: "Marcus Chen",
      role: "Systems Enthusiast",
      offering: "C++ Data Structures & Algorithms",
      offeringCategory: "C++",
      seeking: "REST API Security & JWT Workflows",
      seekingCategory: "Backend",
      matchScore: "89% Match",
      status: "OPEN_PROPOSAL",
      sessions: "New Member",
      avatarBg: "bg-indigo-600"
    }
  ]);

  const categories = ['ALL', 'Python', 'Java', 'Database', 'Frontend', 'Backend'];

  const filteredProposals = proposals.filter(p => {
    if (activeCategory === 'ALL') return true;
    return p.offeringCategory === activeCategory || p.seekingCategory === activeCategory;
  });

  const handleConnect = (id) => {
    if (!interactive) return;
    setProposals(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          status: p.status === 'CONNECTED' ? 'OPEN_PROPOSAL' : 'CONNECTED'
        };
      }
      return p;
    }));
  };

  return (
    <div className="w-full bg-[#0A111E] rounded-xl border border-teal-500/20 overflow-hidden shadow-2xl text-xs md:text-sm font-sans select-none">
      {/* Top Banner Notice */}
      <div className="bg-teal-950/60 border-b border-teal-500/20 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-teal-300 text-[11px] font-medium">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          <span>VISUAL CONCEPT &bull; SkillSwap Peer Learning Hub</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-teal-300/80 font-mono">
          <span>Java &bull; Spring Boot REST &bull; SQL JPA &bull; Maven</span>
        </div>
      </div>

      {/* Header bar */}
      <div className="p-4 border-b border-white/5 bg-[#0D1829] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
            <Repeat className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-white tracking-tight flex items-center gap-2">
              SkillSwap <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20">Spring Boot</span>
            </div>
            <div className="text-[11px] text-slate-400">Reciprocal Knowledge Exchange Network</div>
          </div>
        </div>

        {/* Categories navigation */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-white/5 text-[11px]">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => interactive && setActiveCategory(cat)}
              className={`px-2.5 py-1 rounded transition-all font-medium ${
                activeCategory === cat
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Exchange Cards Grid */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        {filteredProposals.map((item) => (
          <div 
            key={item.id} 
            className="p-3.5 rounded-xl bg-slate-900/70 border border-white/5 hover:border-teal-500/30 transition-all flex flex-col justify-between space-y-3"
          >
            {/* User profile header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full ${item.avatarBg} text-white flex items-center justify-center font-bold text-xs`}>
                  {item.user[0]}
                </div>
                <div>
                  <div className="text-white font-semibold text-xs">{item.user}</div>
                  <div className="text-[10px] text-slate-400">{item.role}</div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20">
                {item.matchScore}
              </span>
            </div>

            {/* Reciprocal Skills: Offering vs Seeking */}
            <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-white/5 text-[11px]">
              <div className="flex items-start gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-[10px] text-slate-400 block font-mono">OFFERING TO TEACH:</span>
                  <span className="text-white font-medium truncate block">{item.offering}</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-1.5 flex items-start gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-[10px] text-slate-400 block font-mono">SEEKING TO LEARN:</span>
                  <span className="text-slate-200 font-medium truncate block">{item.seeking}</span>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3 text-slate-500" /> {item.sessions}
              </span>
              <button
                onClick={() => handleConnect(item.id)}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-all ${
                  item.status === 'CONNECTED'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-teal-600 text-white hover:bg-teal-500 shadow-sm'
                }`}
              >
                {item.status === 'CONNECTED' ? 'Connected ✓' : 'Propose Swap'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Backend Architecture Footer Note */}
      <div className="p-2.5 bg-slate-950/90 border-t border-white/5 flex flex-wrap items-center justify-between text-[11px] text-slate-400 px-4">
        <span className="flex items-center gap-1.5">
          <Coffee className="w-3.5 h-3.5 text-teal-400" />
          <span>Spring Service: <code className="text-teal-300 font-mono">SkillExchangeWorkflowService.matchUsers()</code></span>
        </span>
        <span className="font-mono text-[10px] text-teal-300">
          State Machine: PENDING ➔ ACCEPTED ➔ ACTIVE
        </span>
      </div>
    </div>
  );
}
