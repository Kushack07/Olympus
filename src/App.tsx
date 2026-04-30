/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard,
  Box, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  FileText, 
  Github,
  ChevronRight,
  Database,
  BarChart3,
  Search,
  CheckCircle2,
  Clock,
  ArrowRight,
  Server,
  Zap,
  TrendingDown,
  Lock,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types & Constants ---
type Section = 'overview' | 'systems' | 'engines' | 'performance' | 'governance' | 'docs';

interface NavItem {
  id: Section;
  label: string;
  icon: any;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
  { id: 'systems', label: 'Architecture & Systems', icon: Box },
  { id: 'engines', label: 'Analytics Engines', icon: Cpu },
  { id: 'performance', label: 'Optimization & Perf', icon: Activity },
  { id: 'governance', label: 'Governance & security', icon: ShieldCheck },
  { id: 'docs', label: 'Technical Docs', icon: FileText },
];

/**
 * --- UI COMPONENTS ---
 */

const Card: React.FC<{ children?: React.ReactNode, className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-olympus-surface border border-olympus-border rounded-xl shadow-2xl shadow-black/50 overflow-hidden ${className}`}>
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-10">
    <div className="flex items-center gap-3 mb-2">
      <div className="h-[1px] w-8 bg-olympus-gold/50"></div>
      <span className="text-[10px] font-bold text-olympus-gold uppercase tracking-[0.2em]">{title}</span>
    </div>
    <h2 className="text-4xl font-bold text-white tracking-tight leading-tight mb-4">{title}</h2>
    <p className="text-slate-400 text-lg leading-relaxed max-w-2xl font-light">{subtitle}</p>
  </div>
);

// --- 1. Overview Section ---
const OverviewSection = () => (
  <div className="space-y-8">
    <SectionHeader 
      title="Project Olympus" 
      subtitle="Enterprise Intelligence Platform for Global E-Commerce Operations. Bridging the gap between raw web telemetry and physical supply chain logistics." 
    />

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { label: 'Global Orders Processed', value: '12,458,332', trend: '+12%', icon: Database, color: 'text-olympus-blue' },
        { label: 'Active Regions', value: '28 Nodes', trend: 'Global', icon: Server, color: 'text-emerald-500' },
        { label: 'Avg. Inventory Burn', value: '6.4 Days', trend: '-1.2d', icon: Clock, color: 'text-olympus-gold' },
        { label: 'Predicted Stockouts', value: '17 SKUs', trend: 'Critical', icon: AlertCircle, color: 'text-rose-500' },
      ].map((kpi, i) => (
        <Card key={i} className="p-6 transition-all hover:border-olympus-gold/30 group hover:translate-y-[-2px]">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl bg-olympus-void border border-olympus-border ${kpi.color}`}>
              <kpi.icon size={20} />
            </div>
            <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
              kpi.trend.includes('+') ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
              kpi.trend.includes('-') ? 'bg-olympus-blue/10 text-olympus-blue border-olympus-blue/20' : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}>
              {kpi.trend}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{kpi.label}</p>
          <p className="text-2xl font-bold text-white tracking-tight">{kpi.value}</p>
        </Card>
      ))}
    </div>

    <Card className="p-0 border-olympus-gold/20 bg-gradient-to-br from-olympus-surface to-olympus-void shadow-2xl shadow-olympus-gold/5">
      <div className="p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-olympus-gold/5 blur-[100px] rounded-full"></div>
        <div className="max-w-2xl relative z-10">
          <h3 className="text-2xl font-bold mb-4 text-white">Strategic Impact Statement</h3>
          <p className="text-slate-400 text-lg leading-relaxed mb-8 italic border-l-4 border-olympus-gold pl-6">
            "By implementing Olympus, we have unified our fragmented data silos into a single source of truth. 
            This has directly resulted in a 22% reduction in overstock losses."
          </p>
          <div className="flex flex-wrap gap-6">
             <div className="flex items-center gap-3 text-sm font-medium text-emerald-400">
               <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                 <CheckCircle2 size={16} />
               </div>
               22% Stock Optimization
             </div>
             <div className="flex items-center gap-3 text-sm font-medium text-olympus-blue">
               <div className="w-8 h-8 rounded-full bg-olympus-blue/10 flex items-center justify-center">
                 <CheckCircle2 size={16} />
               </div>
               +14% Marketing ROI
             </div>
          </div>
        </div>
      </div>
    </Card>
  </div>
);

// --- 2. Systems Section ---
const SystemsSection = () => (
  <div className="space-y-12">
    <SectionHeader 
      title="Architecture & Data Flow" 
      subtitle="Standardized Medallion Architecture (Bronze, Silver, Gold) optimized for high-concurrency analytical workloads." 
    />

    <div className="relative">
      {/* Visual Flow Diagram */}
      <div className="flex flex-col gap-12 relative">
        {/* Layer 1: Data Sources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Olist Order Streams', 'Web Traffic Events', 'Warehouse Logs'].map((s, i) => (
             <div key={i} className="bg-olympus-surface/50 border border-olympus-border rounded-lg p-5 flex items-center justify-between group hover:border-olympus-gold/50 transition-all">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-olympus-void text-olympus-blue rounded-lg border border-olympus-blue/20 flex items-center justify-center group-hover:bg-olympus-blue group-hover:text-white transition-all">
                   <Zap size={18} />
                 </div>
                 <span className="font-bold text-white text-sm tracking-wide">{s}</span>
               </div>
               <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50"></div>
             </div>
          ))}
        </div>

        <div className="flex justify-center h-12 relative">
          <div className="w-[1px] h-full bg-gradient-to-b from-olympus-blue/50 to-transparent"></div>
        </div>

        {/* Bronze Layer */}
        <div className="bg-olympus-surface/80 border border-olympus-gold/20 rounded-2xl p-10 relative group hover:border-olympus-gold/40 transition-all shadow-2xl">
          <div className="absolute top-0 left-0 bg-olympus-gold text-olympus-void text-[10px] font-black px-4 py-1.5 rounded-br-xl uppercase tracking-widest">Architectural Node :: Bronze</div>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <h4 className="text-2xl font-bold mb-3 text-white">Ingestion Core</h4>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                High-throughput landing zone for raw telemetry. Optimized for Parquet serialisation 
                with enforced schema-on-read validation protocols.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-tighter">
              <div className="bg-olympus-void px-5 py-3 border border-olympus-border rounded-lg text-slate-400">raw_orders_stream</div>
              <div className="bg-olympus-void px-5 py-3 border border-olympus-border rounded-lg text-slate-400">raw_event_log</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center h-12 relative">
          <div className="w-[1px] h-full bg-gradient-to-b from-olympus-gold/50 to-transparent"></div>
        </div>

        {/* Silver Layer */}
        <div className="bg-olympus-surface/80 border border-olympus-blue/20 rounded-2xl p-10 relative group hover:border-olympus-blue/40 transition-all shadow-2xl">
          <div className="absolute top-0 left-0 bg-olympus-blue text-white text-[10px] font-black px-4 py-1.5 rounded-br-xl uppercase tracking-widest">Architectural Node :: Silver</div>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <h4 className="text-2xl font-bold mb-3 text-white">Refined Unified Schema</h4>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                Joins Olist order data with internal inventory and web telemetry. Implements SCD Type 2 product dimensions, 
                standardized geolocation keys, and PII-masked customer profiles.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 font-mono text-[10px] uppercase tracking-widest">
              <div className="bg-olympus-blue/10 text-olympus-blue px-5 py-3 border border-olympus-blue/20 rounded-lg">fact_sales_olist</div>
              <div className="bg-olympus-blue/10 text-olympus-blue px-5 py-3 border border-olympus-blue/20 rounded-lg">dim_products_scd2</div>
              <div className="bg-olympus-blue/10 text-olympus-blue px-5 py-3 border border-olympus-blue/20 rounded-lg">dim_warehouses</div>
              <div className="bg-olympus-blue/10 text-olympus-blue px-5 py-3 border border-olympus-blue/20 rounded-lg">fact_web_traffic</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="h-8 w-px bg-slate-300 shrink-0"></div>
        </div>

        {/* Gold Layer */}
        <div className="bg-white border border-emerald-300 rounded-xl p-8 shadow-sm relative">
          <div className="absolute top-0 left-0 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-br-lg uppercase tracking-wider">Gold Layer</div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-md">
              <h4 className="text-xl font-bold mb-2">Business Intelligence Aggregates</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                Project-specific materialized views and pre-aggregated Star Schemas designed 
                specifically for L6-level executive dashboards and real-time reporting.
              </p>
            </div>
            <div className="flex flex-col gap-3 font-mono text-xs">
              <div className="bg-emerald-50 text-emerald-700 px-4 py-2 border border-emerald-100 rounded flex items-center justify-between gap-4">
                <span>inventory_forecast_view</span>
                <span className="text-[10px] opacity-60">Materialized</span>
              </div>
              <div className="bg-emerald-50 text-emerald-700 px-4 py-2 border border-emerald-100 rounded flex items-center justify-between gap-4">
                <span>customer_ltv_model</span>
                <span className="text-[10px] opacity-60">Daily Build</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- 3. Engines Section ---
const EnginesSection = () => {
  const [activeEngine, setActiveEngine] = useState(0);

  const engines = [
    {
      title: "Logistics Forecasting",
      purpose: "Predict product stockouts across all warehouses using rolling consumption patterns and supplier lead time.",
      sql: `SELECT
    sku,
    warehouse_id,
    transaction_date,
    SUM(quantity_sold) OVER(
        PARTITION BY sku, warehouse_id
        ORDER BY transaction_date
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS rolling_burn_rate
FROM fact_sales;`,
      impact: ["Prevents stockouts", "Reduces lost revenue", "Optimizes replenishment"],
      output: "inventory_stock_forecast"
    },
    {
      title: "Customer Attribution",
      purpose: "Identify high-value customers and determine which marketing channel acquired them via first-touch analysis.",
      sql: `SELECT
    customer_id,
    FIRST_VALUE(marketing_channel) OVER(
        PARTITION BY customer_id 
        ORDER BY visit_timestamp
    ) AS first_touch_channel
FROM fact_web_traffic;`,
      impact: ["Refines marketing spend", "Identifies LTV tiers", "Validates campaign ROI"],
      output: "marketing_channel_roi"
    },
    {
      title: "Health & Anomaly Detection",
      purpose: "Automated 3-Sigma monitoring detects statistical anomalies in regional sales volume.",
      sql: `SELECT
    region,
    AVG(total_revenue) AS avg_rev,
    STDDEV(total_revenue) AS std_rev
FROM fact_sales
WHERE transaction_date >= CURRENT_DATE - 30
GROUP BY 1;`,
      impact: ["Fraud detection", "Outage alerting", "Performance monitoring"],
      output: "system_incident_log"
    }
  ];

  return (
    <div className="space-y-8">
      <SectionHeader 
        title="Analytics Logic Engines" 
        subtitle="Core SQL logic modules powering the platform's predictive and analytical capabilities." 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-3">
          {engines.map((e, i) => (
             <button
               key={i}
               onClick={() => setActiveEngine(i)}
               className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                 activeEngine === i 
                   ? 'bg-olympus-gold border-olympus-gold text-olympus-void shadow-2xl shadow-olympus-gold/20' 
                   : 'bg-olympus-surface border-olympus-border text-slate-400 hover:border-olympus-gold/30 hover:bg-olympus-surface/80 shadow-lg'
               }`}
             >
               <div className="flex items-center justify-between mb-3">
                 <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${activeEngine === i ? 'text-olympus-void/70' : 'text-olympus-gold'}`}>Vector 0{i + 1}</span>
                 {activeEngine === i && <ArrowRight size={18} />}
               </div>
               <h4 className="text-lg font-bold mb-1 tracking-tight">{e.title}</h4>
               <p className={`text-xs leading-relaxed line-clamp-1 ${activeEngine === i ? 'text-olympus-void/80' : 'text-slate-500'}`}>{e.purpose}</p>
             </button>
          ))}
        </div>

        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEngine}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-0 border-olympus-border bg-olympus-surface shadow-2xl">
                <div className="p-8 border-b border-olympus-border flex flex-col md:flex-row md:items-center justify-between gap-6 bg-olympus-void/50">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1 group">{engines[activeEngine].title}</h4>
                    <span className="text-[10px] text-olympus-gold font-black uppercase tracking-widest">Output Module: {engines[activeEngine].output}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {engines[activeEngine].impact.map((impact, i) => (
                      <span key={i} className="text-[10px] font-bold px-3 py-1.5 rounded-full bg-olympus-gold/10 text-olympus-gold border border-olympus-gold/20 uppercase tracking-tighter">
                        {impact}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-10">
                   <p className="text-sm text-slate-400 mb-8 leading-relaxed font-light border-l-2 border-olympus-blue pl-6 italic">
                     "{engines[activeEngine].purpose}"
                   </p>
                   <div className="bg-olympus-void rounded-xl p-8 relative overflow-hidden group border border-olympus-border shadow-inner">
                      <div className="absolute right-6 top-6 text-slate-600 font-mono text-[10px] uppercase font-black tracking-widest">Platform :: SQL Engine X-1</div>
                      <pre className="font-mono text-sm inline-block w-full">
                        <code className="text-olympus-blue leading-relaxed">
                          {engines[activeEngine].sql}
                        </code>
                      </pre>
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-olympus-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// --- 4. Performance Section ---
const PerformanceSection = () => (
  <div className="space-y-12">
    <SectionHeader 
      title="Performance Benchmarks" 
      subtitle="Detailed evidence of query optimization and throughput improvements via partitioning and indexing." 
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <Card className="p-10 border-rose-500/10 bg-rose-500/[0.02]">
        <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.25em] mb-8">Baseline Condition :: Q1</h4>
        <div className="space-y-8">
          <div className="flex items-end justify-between border-b border-olympus-border pb-6">
            <span className="text-slate-500 text-sm">Query Latency (100M Rows)</span>
            <span className="text-3xl font-bold text-rose-500 tracking-tighter">12.4m</span>
          </div>
          <div className="space-y-4">
             <div className="flex items-center gap-2 text-rose-400 text-[10px] font-black uppercase tracking-widest">
               <TrendingDown size={14} /> Critical Deficiencies
             </div>
             <ul className="space-y-3 text-sm text-slate-400 font-light">
               <li className="flex items-center gap-3"><div className="w-1 h-1 bg-rose-500 rounded-full"></div> Full Table Scan on non-indexed fact_sales</li>
               <li className="flex items-center gap-3"><div className="w-1 h-1 bg-rose-500 rounded-full"></div> Unoptimized O(n²) Cartesian Joins</li>
               <li className="flex items-center gap-3"><div className="w-1 h-1 bg-rose-500 rounded-full"></div> Excessive disk spilling in tempDB</li>
             </ul>
          </div>
        </div>
      </Card>

      <Card className="p-10 border-emerald-500/20 bg-emerald-500/[0.02] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl"></div>
        <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.25em] mb-8">Optimized Deployment :: Olympus v2</h4>
        <div className="space-y-8">
          <div className="flex items-end justify-between border-b border-olympus-border pb-6">
            <span className="text-slate-300 text-sm">Query Latency (100M Rows)</span>
            <div className="text-right">
              <span className="text-3xl font-bold text-emerald-400 tracking-tighter">0.4m</span>
              <span className="block text-[10px] font-black text-emerald-500/60 uppercase tracking-widest mt-1">31x Efficiency Gain</span>
            </div>
          </div>
          <div className="space-y-4">
             <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
               <Zap size={14} /> Optimization Vector Enabled
             </div>
             <ul className="space-y-3 text-sm text-slate-200">
               <li className="flex items-center gap-3 text-emerald-500/80"><CheckCircle2 size={16} /> Distributed Partition Pruning</li>
               <li className="flex items-center gap-3 text-emerald-500/80"><CheckCircle2 size={16} /> Hardware-Accelerated Join Context</li>
               <li className="flex items-center gap-3 text-emerald-500/80"><CheckCircle2 size={16} /> Columnar Compression (Snappy/Zstd)</li>
             </ul>
          </div>
        </div>
      </Card>
    </div>

    <Card className="p-8">
      <div className="flex items-center gap-4 mb-6">
        <BarChart3 className="text-blue-500" />
        <h4 className="font-bold">Optimization Technical Details</h4>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {[
          { title: "Partitioning", desc: "Converted global fact tables into regional partitions, allowing the query engine to completely skip non-relevant chunks of data." },
          { title: "Materialized Views", desc: "Cached frequent complex joins in the Gold layer with automated daily refreshes, moving compute cost to off-peak hours." },
          { title: "Predicate Pushdown", desc: "Ensured filters are applied during the initial scan rather than after joins, reducing the memory footprint by 80%." }
        ].map((item, i) => (
          <div key={i} className="space-y-2">
            <h5 className="font-bold text-slate-800">{item.title}</h5>
            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// --- 5. Governance Section ---
const GovernanceSection = () => (
  <div className="space-y-8">
    <SectionHeader 
      title="Security & Governance" 
      subtitle="Enterprise-grade Role Based Access Control (RBAC) and data classification policies." 
    />

    <Card className="p-0 overflow-hidden border-olympus-border">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-olympus-void/50 border-b border-olympus-border">
            <th className="px-10 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Authority Profile</th>
            <th className="px-10 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Domain Access</th>
            <th className="px-10 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Operational Scope</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-olympus-border">
          {[
            { role: "Business Analyst", tier: "Gold Layer Only", desc: "Read access to pre-aggregated dashboards and validated KPIs.", icon: UserCheck },
            { role: "Data Engineer", tier: "All Tiers", desc: "Pipeline orchestration, ETL modification, and schema migration.", icon: Cpu },
            { role: "Systems Architect", tier: "Core Admin", desc: "Global system control, security auditing, and infrastructure scaling.", icon: Lock }
          ].map((r, i) => (
             <tr key={i} className="hover:bg-olympus-gold/[0.02] transition-colors group">
               <td className="px-10 py-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-olympus-void border border-olympus-border text-slate-500 rounded-xl flex items-center justify-center group-hover:text-olympus-gold group-hover:border-olympus-gold/50 transition-all">
                      <r.icon size={18} />
                    </div>
                    <span className="font-bold text-white tracking-tight">{r.role}</span>
                  </div>
               </td>
               <td className="px-10 py-8">
                  <span className="text-[10px] font-black bg-olympus-blue/10 text-olympus-blue px-4 py-1.5 rounded-lg border border-olympus-blue/20 uppercase tracking-widest">{r.tier}</span>
               </td>
               <td className="px-10 py-8">
                  <span className="text-sm text-slate-400 font-light leading-relaxed">{r.desc}</span>
               </td>
             </tr>
          ))}
        </tbody>
      </table>
    </Card>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <div className="space-y-4">
         <h4 className="text-lg font-bold flex items-center gap-2">
           <ShieldCheck className="text-emerald-500" />
           PII Masking Policy
         </h4>
         <p className="text-sm text-slate-500 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-200">
           Customer emails, addresses, and transaction identifiers are automatically hashed in the Bronze-to-Silver transformation step using HMAC-SHA256, 
           ensuring no identifiable data reaches downstream analyst layers.
         </p>
       </div>
       <div className="space-y-4">
         <h4 className="text-lg font-bold flex items-center gap-2">
           <Search className="text-blue-500" />
           Audit Trail
         </h4>
         <p className="text-sm text-slate-500 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-200">
           Every SQL execution and pipeline run is logged with metadata capturing user identity, runtime duration, 
           and resource consumption for cost allocation and security forensics.
         </p>
       </div>
    </div>
  </div>
);

// --- 6. Docs Section ---
const DocsSection = () => (
  <div className="space-y-12">
    <SectionHeader 
      title="Technical Documentation" 
      subtitle="Comprehensive project repository structure and strategic narrative." 
    />

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-1">
        <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Github className="text-slate-400" size={18} />
          Repository Map
        </h4>
        <div className="bg-slate-900 rounded-xl p-6 text-sm font-mono text-slate-300 leading-loose">
          <div className="flex items-center gap-2 text-slate-500 mb-2">
            <ArrowRight size={14} className="rotate-90" /> project-olympus/
          </div>
          <div className="ml-6 space-y-1">
            <div className="flex items-center gap-2 text-emerald-400">├── data/ <span className="text-[10px] text-slate-600 ml-auto uppercase">Raw Datasets</span></div>
            <div className="flex items-center gap-2 text-slate-500">├── sql/</div>
            <div className="ml-6 border-l border-slate-700 pl-4 space-y-1 text-slate-400">
               <div>├── schema_design.sql</div>
               <div>├── logistics_engine.sql</div>
               <div>├── customer_att.sql</div>
            </div>
            <div className="flex items-center gap-2 text-slate-500">├── pipelines/</div>
            <div className="ml-6 border-l border-slate-700 pl-4 space-y-1 text-slate-400">
               <div>├── bronze_ingest.py</div>
               <div>├── silver_trans.sql</div>
               <div>├── gold_analytics.sql</div>
            </div>
            <div className="flex items-center gap-2 text-blue-400">├── dashboards/</div>
            <div className="flex items-center gap-2 text-slate-500">├── docs/</div>
            <div className="ml-6 border-l border-slate-700 pl-4 text-slate-400">
               <div>└── architecture.md</div>
            </div>
            <div className="text-white mt-4">└── README.md</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <Card className="p-10 border-olympus-border bg-olympus-surface">
           <header className="border-b border-olympus-border pb-8 mb-10 flex justify-between items-end">
              <div>
                 <span className="text-[10px] font-black text-olympus-gold uppercase tracking-[0.3em]">Institutional Standard :: Q2-26</span>
                 <h2 className="text-3xl font-bold text-white tracking-tight mt-1">Project Olympus: Strategic Integration</h2>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-slate-500 font-mono uppercase tracking-widest">Document ID: OLY-S-882</span>
                <span className="block text-xs text-olympus-blue font-mono font-bold mt-1 tracking-tighter">CONFIDENTIAL :: LEVEL L6 ONLY</span>
              </div>
           </header>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm text-slate-400 leading-relaxed font-light">
              <section className="space-y-4">
                 <h5 className="font-black text-white uppercase text-[10px] tracking-[0.2em] flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-olympus-gold rounded-full"></div>
                   Problem Statement
                 </h5>
                 <p>
                   Fragmented supply chain telemetry currently results in $4.2M annual holding losses. 
                   Attribution blind-spots prevent precise capital allocation across global marketing vectors.
                 </p>
              </section>
              <section className="space-y-4">
                 <h5 className="font-black text-white uppercase text-[10px] tracking-[0.2em] flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-olympus-gold rounded-full"></div>
                   Tactical Resolution
                 </h5>
                 <p>
                   Olympus unifies the entire lifecycle via a Medallion architecture. Standardized 
                   refinement layers ensure high-fidelity insights while minimizing computational overhead.
                 </p>
              </section>
              <section className="space-y-4">
                 <h5 className="font-black text-white uppercase text-[10px] tracking-[0.2em] flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-olympus-gold rounded-full"></div>
                   Efficiency Target
                 </h5>
                 <p>
                   Deployment of Vector 01 (Forecasting) targeting 15% reduction in warehouse stockouts. 
                   Expected amortized cost saving exceeds $1.8M in Year 1.
                 </p>
              </section>
              <section className="space-y-4">
                 <h5 className="font-black text-white uppercase text-[10px] tracking-[0.2em] flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-olympus-gold rounded-full"></div>
                   Security Invariant
                 </h5>
                 <p>
                   Mandatory HMAC-SHA256 obfuscation of all identifiable datasets at ingestion. 
                   Governance enforced via cryptographically verified role-based access tokens.
                 </p>
              </section>
           </div>
           
           <footer className="mt-12 pt-10 border-t border-olympus-border flex justify-center">
              <button className="text-white text-xs font-black uppercase tracking-[0.25em] hover:text-olympus-gold transition-colors flex items-center gap-3 bg-olympus-void px-8 py-4 rounded-xl border border-olympus-border hover:border-olympus-gold/50 shadow-xl group">
                 Request Repository Clearance <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
           </footer>
        </Card>
      </div>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Section>('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewSection />;
      case 'systems': return <SystemsSection />;
      case 'engines': return <EnginesSection />;
      case 'performance': return <PerformanceSection />;
      case 'governance': return <GovernanceSection />;
      case 'docs': return <DocsSection />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-olympus-void flex flex-col md:flex-row font-sans text-slate-300">
      {/* Side Navigation Bar */}
      <aside className="w-full md:w-72 bg-olympus-surface border-r border-olympus-border flex flex-col sticky top-0 md:h-screen z-50 overflow-hidden">
        <div className="p-8 border-b border-olympus-border relative group">
          <div className="absolute top-0 left-0 w-full h-full bg-olympus-gold/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 bg-olympus-surface border border-olympus-gold/30 rounded-xl flex items-center justify-center text-olympus-gold shadow-lg shadow-black group-hover:border-olympus-gold transition-colors">
               <Box size={24} className="group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tighter text-white leading-tight">OLYMPUS</h1>
              <p className="text-[10px] font-extrabold text-olympus-gold uppercase tracking-[0.25em] leading-none">Data Systems</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative overflow-hidden ${
                activeTab === item.id 
                  ? 'bg-olympus-gold/10 text-olympus-gold font-bold border border-olympus-gold/20' 
                  : 'text-slate-500 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              {activeTab === item.id && <motion.div layoutId="nav-active" className="absolute left-0 top-0 w-1 h-full bg-olympus-gold" />}
              <item.icon className={`transition-colors ${activeTab === item.id ? 'text-olympus-gold' : 'text-slate-600 group-hover:text-slate-400'}`} size={18} />
              <span className="text-sm tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6">
          <div className="bg-olympus-void rounded-2xl p-6 text-white border border-olympus-border overflow-hidden relative group">
             <div className="relative z-10">
                <span className="text-[10px] font-black text-olympus-gold uppercase tracking-[0.2em] block mb-3">Authority Hub</span>
                <p className="text-xs font-bold mb-4 leading-relaxed tracking-tight text-white">System Operator<br/><span className="text-olympus-blue uppercase font-black tracking-widest text-[10px]">Senior BI Architect</span></p>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]"></div>
                   Verified Node :: Stable
                </div>
             </div>
             <ShieldCheck size={80} className="absolute -right-4 -bottom-4 text-olympus-gold/5 group-hover:text-olympus-gold/10 transition-all rotate-12" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden bg-olympus-void">
        {/* Top Header */}
        <header className="h-20 bg-olympus-surface/50 backdrop-blur-xl border-b border-olympus-border px-10 flex items-center justify-between shrink-0 relative z-40">
           <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
             <span className="hover:text-olympus-gold transition-colors cursor-pointer">Terminal</span>
             <ChevronRight size={12} className="text-slate-700" />
             <span className="text-white">{NAV_ITEMS.find(n => n.id === activeTab)?.label}</span>
           </div>
           
           <div className="flex items-center gap-6">
             <div className="relative hidden lg:block">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
               <input 
                 type="text" 
                 placeholder="Search System Records..." 
                 className="pl-11 pr-6 py-2.5 bg-olympus-void border border-olympus-border rounded-lg text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-olympus-gold/50 focus:ring-4 focus:ring-olympus-gold/5 transition-all w-80 shadow-inner"
               />
             </div>
             <div className="flex items-center gap-3 border-l border-olympus-border pl-6">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-white">BI ARCHITECT</p>
                  <p className="text-[10px] font-bold text-olympus-gold uppercase tracking-tighter">Level L6</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-olympus-gold to-[#85681A] border border-white/10 flex items-center justify-center text-olympus-void font-black shadow-lg shadow-olympus-gold/20">
                  L6
                </div>
             </div>
           </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-10 lg:p-16 custom-scrollbar scroll-smooth">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
          
          <footer className="mt-32 pt-10 border-t border-olympus-border text-center pb-12">
            <p className="text-[10px] font-black text-olympus-gold uppercase tracking-[0.3em] mb-3 font-mono opacity-40">System Integrity Verified :: Olympus Node-ID 882.v2</p>
            <p className="text-xs text-slate-600 font-light tracking-wide uppercase">© 2026 Olympus Data Systems :: Enterprise Intelligence Protocol</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
