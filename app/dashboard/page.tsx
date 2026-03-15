"use client";

import { useEffect, useState } from "react";
import { fetchDashboardData } from "@/app/actions/metrics";
import { ModeToggle } from "../components/mode-toggle";

interface CallStats {
  total_calls: number;
  deals_closed: number;
  positive_sentiment: number;
  avg_rate: number;
}

interface CallActivity {
  id: string;
  mc: string;
  load: string;
  rate: number | null;
  outcome: "deal_closed" | "deal_failed" | "info_only";
  sentiment: "positive" | "neutral" | "negative";
}

interface DashboardData {
  stats: CallStats;
  recentCalls: CallActivity[];
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadData() {
      const result = await fetchDashboardData();
      if (result) setData(result);
      else setError(true);
    }
    loadData();
  }, []);

  if (error) return <div className="p-10 text-red-500 font-bold">Connection Failed.</div>;
  if (!data) return <div className="p-10 text-gray-400 animate-pulse font-mono uppercase text-xs">Synchronizing...</div>;

  const { stats, recentCalls } = data;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 p-8 transition-colors duration-500">
      
      {/* Header Area */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tighter uppercase text-slate-900 dark:text-white">
            Brokerage Engine
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-mono mt-1 tracking-widest uppercase">
            Automated Inbound Intelligence • v1.0.4
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <ModeToggle />
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-mono text-green-600 dark:text-green-500 uppercase tracking-widest font-bold">
              Operational
            </span>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatCard title="Total Volume" value={stats.total_calls} sub="Calls processed" />
        <StatCard 
          title="Conversion" 
          value={`${((stats.deals_closed / stats.total_calls) * 100 || 0).toFixed(1)}%`} 
          sub="Negotiation success" 
          highlight 
        />
        <StatCard 
          title="Positive Sent." 
          value={`${((stats.positive_sentiment / stats.total_calls) * 100 || 0).toFixed(0)}%`} 
          sub="Carrier feedback" 
        />
        <StatCard title="Avg. Market Rate" value={`$${stats.avg_rate.toFixed(0)}`} sub="Price index" />
      </div>

      {/* Activity Table Container */}
      <div className="bg-white dark:bg-[#0f0f0f] border border-slate-200 dark:border-white/5 rounded-3xl p-8 shadow-sm dark:shadow-2xl">
        <h3 className="text-lg font-bold tracking-tight mb-8 text-slate-800 dark:text-slate-200 uppercase text-[12px] tracking-widest">
          Recent Live Extractions
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-widest border-b border-slate-100 dark:border-white/5">
                <th className="pb-5">Carrier Entity (MC)</th>
                <th className="pb-5">Load Ref</th>
                <th className="pb-5 text-right">Negotiation Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {recentCalls.map((call) => (
                <tr key={call.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.01] transition-all">
                  <td className="py-5 font-mono text-sm text-blue-600 dark:text-blue-400 font-bold">{call.mc}</td>
                  <td className="py-5 text-sm text-slate-600 dark:text-slate-400 font-medium">{call.load}</td>
                  <td className="py-5 text-right">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-tighter ${
                      call.outcome === 'deal_closed' 
                        ? 'bg-green-500/10 text-green-600 dark:text-green-400' 
                        : 'bg-red-500/10 text-red-600 dark:text-red-400'
                    }`}>
                      {call.outcome.replace('_', ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, sub, highlight = false }: { title: string, value: string | number, sub: string, highlight?: boolean }) {
  return (
    <div className={`p-6 rounded-3xl border transition-all duration-300 hover:translate-y-[-2px] ${
      highlight 
        ? 'border-blue-500/30 bg-blue-500/5 dark:bg-blue-500/10 shadow-lg shadow-blue-500/5' 
        : 'border-slate-200 dark:border-white/5 bg-white dark:bg-[#0f0f0f]'
    }`}>
      <p className="text-slate-400 dark:text-slate-500 text-[9px] font-bold uppercase tracking-[0.15em] mb-2">{title}</p>
      <p className={`text-3xl font-black tracking-tighter ${highlight ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
        {value}
      </p>
      <p className="text-[10px] text-slate-400 dark:text-slate-600 mt-2 font-mono uppercase tracking-wider">{sub}</p>
    </div>
  );
}