import React, { useState } from 'react';
import { 
  ArrowRight, Sparkles, Terminal, Code2, Play, 
  CheckCircle2, Copy, Check, Database, Zap, Layers 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onExploreClick, onContactClick }) {
  const [activeTab, setActiveTab] = useState('fastapi');
  const [isCopied, setIsCopied] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionOutput, setExecutionOutput] = useState(null);

  const snippets = {
    fastapi: {
      filename: "inventory_service.py",
      language: "Python 3.12 (FastAPI + Pydantic)",
      code: `@router.get("/vehicles", response_model=List[VehicleOut])
async def list_inventory(
    status: InventoryStatus = Query(InventoryStatus.IN_STOCK),
    db: AsyncSession = Depends(get_db_session),
    current_user: User = Depends(get_authenticated_user)
):
    """
    Tiered REST endpoint querying inventory via SQLAlchemy ORM.
    Strictly validates roles, handles pagination, and logs latency.
    """
    query = (
        select(Vehicle)
        .where(Vehicle.status == status)
        .order_by(Vehicle.created_at.desc())
    )
    result = await db.execute(query)
    return result.scalars().all()`,
      sampleResponse: `HTTP/1.1 200 OK
content-type: application/json
x-process-time: 0.012s

[
  {
    "vin": "WAUZZZF27NA019284",
    "make": "Porsche",
    "model": "718 Cayman GT4",
    "price": 104500,
    "status": "IN_STOCK",
    "validated_by": "Pydantic_v2"
  }
]`
    },
    rag: {
      filename: "rag_decision_graph.py",
      language: "Python (LangGraph + ChromaDB)",
      code: `def route_query_node(state: RAGState) -> str:
    """
    Evaluates semantic vector distance in ChromaDB.
    Routes to local document synthesizer or fallback search.
    """
    retrieved_docs = chroma_store.similarity_search_with_score(
        state["question"], k=3
    )
    top_score = retrieved_docs[0][1] if retrieved_docs else 0.0

    if top_score >= SIMILARITY_THRESHOLD:
        return "generate_grounded_answer"
    return "tavily_web_search_fallback"`,
      sampleResponse: `[LangGraph State: ROUTED]
Similarity Score: 0.914 (Threshold: >=0.75)
Route: "generate_grounded_answer"
Citation: "[Security_Spec_v2.pdf • §4.2, p.14]"
Hallucination Check: PASSED`
    },
    automation: {
      filename: "data_cleaner_worker.py",
      language: "Python (Batch Automation)",
      code: `def batch_process_records(source_csv: Path, output_json: Path):
    """
    Cleans raw customer/inventory datasets, sanitizes nulls,
    and publishes structured JSON payloads for API consumption.
    """
    records = []
    with open(source_csv, mode="r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            cleaned = sanitize_and_validate(row)
            records.append(cleaned)

    write_json_atomically(output_json, records)
    logger.info(f"Successfully processed {len(records)} records.")`,
      sampleResponse: `[Worker Process: SUCCESS]
Scanned: "dealership_raw_feed_2024.csv"
Rows Ingested: 1,420 rows
Invalid Entries Filtered: 14 rows
Output Created: "inventory_clean.json" (0.18s)`
    }
  };

  const currentSnippet = snippets[activeTab];

  const handleRunCode = () => {
    setIsExecuting(true);
    setExecutionOutput(null);
    setTimeout(() => {
      setIsExecuting(false);
      setExecutionOutput(currentSnippet.sampleResponse);
    }, 600);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-indigo-600/15 via-violet-600/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10 animate-glow"></div>
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-mono shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Open for Python & Backend Inquiries</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-white tracking-tight font-display leading-[1.15]">
              Building Intelligent <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Software & Backend Solutions
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-sans">
              {personalInfo.heroSubheading}
            </p>

            {/* Focus Tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {["Python & FastAPI", "RESTful APIs", "AI & LLM Integration", "PostgreSQL / SQLite", "Automation"].map((tag) => (
                <span 
                  key={tag}
                  className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-white/5 border border-white/10 text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onExploreClick}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 text-white font-semibold text-sm hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onContactClick}
                className="px-5 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-white/10 hover:border-indigo-500/40 font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Contact Me</span>
              </button>
            </div>

            {/* Honest Positioning Note */}
            <div className="pt-2 text-xs text-slate-400/90 flex items-center justify-center lg:justify-start gap-2 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
              <span>Computer Science Engineering Student &bull; Case Studies & Code</span>
            </div>
          </div>

          {/* Right Column: Interactive Code Editor / API Workbench */}
          <div className="lg:col-span-6">
            <div className="w-full bg-[#0B0F19] rounded-2xl border border-white/10 shadow-2xl shadow-indigo-950/40 overflow-hidden">
              {/* Window Title Bar */}
              <div className="px-4 py-3 bg-[#080B14] border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 text-xs font-mono text-slate-400 truncate">
                    {currentSnippet.filename}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyCode}
                    className="p-1.5 rounded hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                    title="Copy code"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={handleRunCode}
                    disabled={isExecuting}
                    className="px-2.5 py-1 rounded bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/30 text-xs font-mono flex items-center gap-1.5 transition-all"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{isExecuting ? 'Executing...' : 'Run Simulation'}</span>
                  </button>
                </div>
              </div>

              {/* Workbench Tab Switcher */}
              <div className="flex items-center bg-[#070A12] border-b border-white/5 px-2 text-xs font-mono overflow-x-auto">
                <button
                  onClick={() => { setActiveTab('fastapi'); setExecutionOutput(null); }}
                  className={`px-3 py-2 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    activeTab === 'fastapi'
                      ? 'border-indigo-500 text-indigo-300 bg-white/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>FastAPI Router</span>
                </button>

                <button
                  onClick={() => { setActiveTab('rag'); setExecutionOutput(null); }}
                  className={`px-3 py-2 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    activeTab === 'rag'
                      ? 'border-indigo-500 text-indigo-300 bg-white/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LangGraph RAG</span>
                </button>

                <button
                  onClick={() => { setActiveTab('automation'); setExecutionOutput(null); }}
                  className={`px-3 py-2 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    activeTab === 'automation'
                      ? 'border-indigo-500 text-indigo-300 bg-white/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Automation Script</span>
                </button>
              </div>

              {/* Code Snippet Box */}
              <div className="p-4 bg-[#090D18] overflow-x-auto">
                <pre className="text-xs font-mono leading-relaxed text-slate-300">
                  <code>{currentSnippet.code}</code>
                </pre>
              </div>

              {/* Execution / Output Drawer */}
              <div className="p-3 bg-[#06080F] border-t border-white/5">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    <span>Simulated Execution Console</span>
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {executionOutput ? "Status: 200 OK" : "Click 'Run Simulation' above"}
                  </span>
                </div>
                <div className="p-2.5 rounded bg-slate-950 border border-white/5 text-[11px] font-mono text-indigo-200 whitespace-pre-wrap max-h-32 overflow-y-auto">
                  {executionOutput ? (
                    executionOutput
                  ) : (
                    <span className="text-slate-500">
                      $ python {currentSnippet.filename} --mock-test
                      {"\n"}Ready. Press 'Run Simulation' to observe structured response.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
