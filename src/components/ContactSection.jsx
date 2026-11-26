import React, { useState } from 'react';
import { 
  Mail, MessageSquare, Send, Check, Copy, ArrowUpRight, 
  Github, Linkedin, Sparkles, Terminal, ShieldCheck 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ContactSection({ selectedService }) {
  const [activeCategory, setActiveCategory] = useState(
    selectedService?.title || 'Python Automation'
  );
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    'Python Automation',
    'Backend & REST API',
    'AI & RAG Integration',
    'Database & SQL Modeling',
    'Bug Fixing & Debugging',
    'General Inquiry'
  ];

  const generatedBrief = `Hi Akanksha,

I came across your developer portfolio. I have a project inquiry regarding ${activeCategory}.

Project Overview:
${projectDetails || "[Brief description of your requirements, timeline, or data inputs]"}

Contact:
Name: ${clientName || "[Your Name]"}
Email: ${clientEmail || "[Your Email]"}

Looking forward to discussing this!`;

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(generatedBrief);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Prepare mailto link with encoded content
    const subject = encodeURIComponent(`Fiverr / Project Inquiry: ${activeCategory}`);
    const body = encodeURIComponent(generatedBrief);
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#070A12] relative border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Start a Conversation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            Have an idea? Let's build it.
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Whether you need Python automation, backend APIs, database integration, or an AI-powered feature, let's discuss how I can help.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Links & Profile Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1322] border border-white/10 shadow-xl space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white font-display">Direct Channels</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Connect with me directly on professional networks or start a Fiverr order.
                </p>
              </div>

              {/* GitHub Card */}
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-900/80 border border-white/5 hover:border-indigo-500/40 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      GitHub Profile
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      @Akankshakri-sudo
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </a>

              {/* LinkedIn Card */}
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-900/80 border border-white/5 hover:border-indigo-500/40 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-950/60 text-blue-400 border border-blue-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                      LinkedIn Network
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      /in/akanksha74
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </a>

              {/* Email Address */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-indigo-950/60 text-indigo-400 border border-indigo-500/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 font-mono">Email Address</div>
                    <div className="text-sm font-semibold text-white truncate font-mono">
                      {personalInfo.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Trust Notice */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/5 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-white font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>What you can expect from me:</span>
              </div>
              <ul className="space-y-1.5 list-disc list-inside text-slate-300 pl-1">
                <li>Prompt and honest communication regarding scope and feasibility.</li>
                <li>Well-documented Python code with clean modular structure.</li>
                <li>Automated tests and clear instructions for running locally or in Docker.</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Builder & Fiverr Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1322] border border-white/10 shadow-xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white font-display">
                    Project Inquiry Builder
                  </h3>
                  <p className="text-xs text-slate-400">
                    Select a topic to generate a ready-to-send brief for Fiverr or email.
                  </p>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  Fast Response
                </span>
              </div>

              {/* Service Category Selector Tabs */}
              <div>
                <label className="text-xs font-mono text-slate-400 block mb-2">
                  Select Project Area:
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                        activeCategory === cat
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/5'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inquiry Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-slate-400 block mb-1">
                      Your Name / Company
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Smith"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-400 block mb-1">
                      Your Contact Email
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. alex@company.com"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Project Details & Goals
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe what you want to build or automate (e.g. 'I need a Python script to parse weekly Excel files and push clean records to a PostgreSQL database via a FastAPI endpoint')."
                    value={projectDetails}
                    onChange={(e) => setProjectDetails(e.target.value)}
                    className="w-full bg-slate-900/90 border border-white/10 rounded-xl p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  ></textarea>
                </div>

                {/* Form Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message / Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
                    title="Copy formatted message for Fiverr chat"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Copied for Fiverr!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Message Generated Preview Drawer */}
              <div className="p-3 bg-slate-950/80 rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">
                  Message Preview (Ready for Fiverr Direct Chat):
                </span>
                <pre className="text-[11px] font-mono text-slate-400 whitespace-pre-wrap leading-relaxed max-h-28 overflow-y-auto">
                  {generatedBrief}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
