import React, { useState } from 'react';
import { 
  Car, Search, Filter, Plus, ShieldCheck, Database, 
  Tag, ArrowUpDown, ChevronRight, CheckCircle2, AlertCircle 
} from 'lucide-react';

export default function AutoApexMockup({ interactive = true }) {
  const [filter, setFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const vehicles = [
    {
      vin: "WAUZZZF27NA019284",
      make: "Porsche",
      model: "718 Cayman GT4",
      year: 2024,
      mileage: "2,400 mi",
      price: "$104,500",
      status: "IN_STOCK",
      fuel: "Gasoline",
      color: "Shark Blue",
      tags: ["FastAPI Managed", "Verified VIN"]
    },
    {
      vin: "5YJ3E1EB9PF829103",
      make: "Tesla",
      model: "Model 3 Performance",
      year: 2023,
      mileage: "8,120 mi",
      price: "$44,900",
      status: "RESERVED",
      fuel: "Electric",
      color: "Midnight Silver",
      tags: ["EV Catalog", "Pending Sale"]
    },
    {
      vin: "WBA33AY08PFP48102",
      make: "BMW",
      model: "M4 Competition xDrive",
      year: 2024,
      mileage: "1,150 mi",
      price: "$89,800",
      status: "IN_STOCK",
      fuel: "Gasoline",
      color: "Isle of Man Green",
      tags: ["Performance", "Inspection Passed"]
    },
    {
      vin: "WAUZZZF55MA049182",
      make: "Audi",
      model: "RS5 Sportback",
      year: 2023,
      mileage: "11,400 mi",
      price: "$68,200",
      status: "IN_TRANSIT",
      fuel: "Gasoline",
      color: "Nardo Gray",
      tags: ["Incoming", "Awaiting Intake"]
    }
  ];

  const filteredVehicles = vehicles.filter(v => {
    const matchesFilter = filter === 'ALL' || v.status === filter;
    const matchesSearch = v.make.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.vin.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="w-full bg-[#0D1322] rounded-xl border border-blue-500/20 overflow-hidden shadow-2xl text-xs md:text-sm font-sans select-none">
      {/* Top Banner Notice */}
      <div className="bg-blue-950/70 border-b border-blue-500/20 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-blue-300 text-[11px] font-medium">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
          <span>VISUAL CONCEPT &bull; AutoApex Dealership UI</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-blue-400/80 font-mono">
          <span>FastAPI REST &bull; SQLAlchemy ORM &bull; JWT Auth</span>
        </div>
      </div>

      {/* App Header & Navigation */}
      <div className="p-4 border-b border-white/5 bg-[#0F172A]/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-white tracking-tight flex items-center gap-2">
              AutoApex <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">v1.2-dev</span>
            </div>
            <div className="text-[11px] text-slate-400">Dealership Inventory & Operations Portal</div>
          </div>
        </div>

        {/* Quick KPI stats */}
        <div className="flex items-center gap-3 text-slate-300">
          <div className="bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-white/5">
            <span className="text-[10px] text-slate-400 block">Total Units</span>
            <span className="font-bold text-white font-mono">42 Vehicles</span>
          </div>
          <div className="bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-white/5">
            <span className="text-[10px] text-emerald-400 block">Available</span>
            <span className="font-bold text-emerald-300 font-mono">28 Ready</span>
          </div>
        </div>
      </div>

      {/* Control Bar: Search & Filter Tabs */}
      <div className="p-3 bg-[#0B101D] border-b border-white/5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <div className="relative w-full max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search make, model, VIN..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/90 border border-white/10 rounded-md pl-8 pr-2 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Status Filter Buttons */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-white/5 text-[11px]">
          {['ALL', 'IN_STOCK', 'RESERVED', 'IN_TRANSIT'].map((status) => (
            <button
              key={status}
              onClick={() => interactive && setFilter(status)}
              className={`px-2.5 py-1 rounded transition-all font-medium ${
                filter === status 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {status === 'ALL' ? 'All' : status.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/5 bg-slate-900/40 text-slate-400 font-mono text-[10px] uppercase tracking-wider">
              <th className="py-2.5 px-4">Vehicle Details</th>
              <th className="py-2.5 px-3">VIN Identifier</th>
              <th className="py-2.5 px-3">Mileage / Fuel</th>
              <th className="py-2.5 px-3">Price (USD)</th>
              <th className="py-2.5 px-3">Stock Status</th>
              <th className="py-2.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredVehicles.map((v, idx) => (
              <tr key={idx} className="hover:bg-blue-950/20 transition-colors">
                <td className="py-3 px-4">
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    {v.year} {v.make} {v.model}
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
                    <span>{v.color}</span>
                  </div>
                </td>
                <td className="py-3 px-3 font-mono text-[11px] text-slate-300">
                  {v.vin}
                </td>
                <td className="py-3 px-3 text-slate-300">
                  <div>{v.mileage}</div>
                  <div className="text-[10px] text-slate-500">{v.fuel}</div>
                </td>
                <td className="py-3 px-3 font-bold text-white font-mono">
                  {v.price}
                </td>
                <td className="py-3 px-3">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    v.status === 'IN_STOCK' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : v.status === 'RESERVED'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}>
                    <span className="w-1 h-1 rounded-full bg-current"></span>
                    {v.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="text-[11px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer">
                    Inspect API &rarr;
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Backend Architecture Footer Note */}
      <div className="p-2.5 bg-slate-950/90 border-t border-white/5 flex flex-wrap items-center justify-between text-[11px] text-slate-400 px-4">
        <span className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-blue-400" />
          <span>Endpoint: <code className="text-blue-300 font-mono">GET /api/v1/inventory?status={filter}</code></span>
        </span>
        <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" /> 200 OK &bull; Response Time: 14ms
        </span>
      </div>
    </div>
  );
}
