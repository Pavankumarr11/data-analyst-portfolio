"use client"

import React, { useRef } from "react"
import { motion, useInView, Variants } from "framer-motion"
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Users, 
  Activity, 
  AlertTriangle, 
  Clock,
  TrendingDown
} from "lucide-react"

// --- ANALYTICAL DESIGN SYSTEM ---

const COLORS = {
  // Primary Logic
  background: "#020617", // Deep Slate 950
  surface:    "#0f172a", // Slate 900
  border:     "#1e293b", // Slate 800
  
  // Data Semantics
  neutral:    "#38bdf8", // Sky 400 - Information
  risk:       "#fb7185", // Rose 400 - Churn/Danger
  stable:     "#34d399", // Emerald 400 - Growth/Health
  context:    "#94a3b8", // Slate 400 - Labels
  ink:        "#f8fafc"  // Slate 50 - Values
}

// --- MOTION PHYSICS ---
// "The Executive Curve" - Heavy friction, high confidence. 
// No bounce. Feels like a luxury car door closing.
const EASE_PHYSICS = [0.2, 0.65, 0.3, 0.9]

const VARIANTS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12, // Slow, deliberate sequence
        delayChildren: 0.1
      }
    }
  },
  item: {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.9, ease: EASE_PHYSICS } 
    }
  },
  draw: {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1, 
      transition: { duration: 1.8, ease: EASE_PHYSICS } 
    }
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { duration: 1, ease: "easeOut" } 
    }
  }
}

// --- DATA ---
const kpis = [
  { label: "Total Customers", value: "7,043", trend: "+2.4%", trendDir: "up", icon: Users },
  { label: "Churn Rate", value: "27.0%", trend: "-1.2%", trendDir: "down", icon: Activity, alert: true },
  { label: "Risk Segment", value: "1,869", sub: "Requires intervention", icon: AlertTriangle, color: "text-rose-400" },
  { label: "Avg Tenure", value: "32.3 mo", sub: "Lifetime Value Stable", icon: Clock },
]

const trendData = [32, 30, 28, 27, 25, 24, 23, 22] // Down is good for churn
const drivers = [
  { label: "Short Tenure (<3mo)", value: 90 },
  { label: "Tech Support Friction", value: 78 },
  { label: "Month-to-Month Contract", value: 72 },
  { label: "Pricing Sensitivity", value: 55 },
]

// --- SUB-COMPONENTS ---

function KpiCard({ data }: { data: typeof kpis[0] }) {
  const isNegativeContext = data.trendDir === 'down' && !data.alert // Usually down is bad, unless it's churn
  const isPositiveContext = data.trendDir === 'up' || (data.trendDir === 'down' && data.alert)

  return (
    <motion.div 
      variants={VARIANTS.item}
      className="group relative p-6 rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm hover:bg-slate-900/60 transition-colors duration-500"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg ${data.alert ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-800 text-slate-400'}`}>
          <data.icon size={18} strokeWidth={2} />
        </div>
        
        {data.trend && (
          <div className="flex flex-col items-end">
             <div className={`flex items-center gap-1 text-sm font-semibold ${isPositiveContext ? 'text-emerald-400' : 'text-slate-400'}`}>
                {data.trend}
                {data.trendDir === 'down' ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
             </div>
             <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">MoM</span>
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="text-3xl font-bold text-slate-50 tracking-tight tabular-nums">
            {data.value}
        </div>
        <div className="text-sm text-slate-400 font-medium">{data.label}</div>
        {data.sub && (
            <div className={`text-xs mt-1 font-medium ${data.color || 'text-slate-500'}`}>
                {data.sub}
            </div>
        )}
      </div>
    </motion.div>
  )
}

function MomentumChart() {
  const height = 200
  const width = 400
  const max = Math.max(...trendData) * 1.15
  const min = Math.min(...trendData) * 0.8
  
  // Normalize data to SVG coordinates
  const points = trendData.map((val, i) => {
    const x = (i / (trendData.length - 1)) * width
    const y = height - ((val - min) / (max - min)) * height
    return `${x},${y}`
  }).join(" ")

  return (
    <motion.div 
      variants={VARIANTS.item} 
      className="col-span-1 lg:col-span-2 p-8 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm flex flex-col justify-between"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-200">Retention Momentum</h3>
          <p className="text-sm text-slate-400 mt-1">Churn velocity over last 8 months</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <TrendingDown size={14} className="text-emerald-400" />
            <span className="text-xs font-medium text-emerald-400">Risk Stabilizing</span>
        </div>
      </div>

      <div className="relative w-full h-48">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={COLORS.risk} />   {/* Started High (Bad) */}
              <stop offset="100%" stopColor={COLORS.neutral} /> {/* Ending Lower (Neutral) */}
            </linearGradient>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.neutral} stopOpacity={0.15} />
              <stop offset="100%" stopColor={COLORS.neutral} stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Context Grid */}
          <line x1="0" x2={width} y1={height} y2={height} stroke={COLORS.border} strokeWidth="1" />
          <line x1="0" x2={width} y1={0} y2={0} stroke={COLORS.border} strokeDasharray="4 4" strokeWidth="1" opacity={0.5} />
          
          {/* Target Line (Strategic Context) */}
          <motion.g 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 1, duration: 1 }}
          >
            <line x1="0" x2={width} y1={height * 0.8} y2={height * 0.8} stroke={COLORS.stable} strokeDasharray="6 6" strokeWidth="1.5" opacity={0.4} />
            <text x={width} y={(height * 0.8) - 8} textAnchor="end" className="fill-emerald-500/50 text-[10px] font-mono uppercase">Target (20%)</text>
          </motion.g>

          {/* Area Fill - Appears after line */}
          <motion.path
            d={`M0,${height} L${points} L${width},${height} Z`}
            fill="url(#areaGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
          />

          {/* The Data Line */}
          <motion.path
            d={`M${points}`}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={VARIANTS.draw}
          />
          
          {/* Latest Data Point - The "Now" */}
          <motion.circle 
            cx={width} 
            cy={height - ((trendData[trendData.length-1] - min) / (max - min)) * height} 
            r="4" 
            fill={COLORS.background}
            stroke={COLORS.neutral}
            strokeWidth="3"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.8, type: "spring" }}
          />
        </svg>
      </div>
    </motion.div>
  )
}

function CompositionDonut() {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  const retained = 73
  const retainedStroke = (retained / 100) * circumference
  const churnedStroke = circumference - retainedStroke

  return (
    <motion.div 
      variants={VARIANTS.item} 
      className="col-span-1 p-8 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm flex flex-col items-center justify-center relative"
    >
      <div className="w-full mb-4">
         <h3 className="text-lg font-semibold text-slate-200">Composition</h3>
         <p className="text-sm text-slate-400">Total base distribution</p>
      </div>

      <div className="relative w-56 h-56 flex items-center justify-center">
        <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
          {/* Base Track */}
          <circle cx="90" cy="90" r={radius} stroke={COLORS.border} strokeWidth="10" fill="none" opacity={0.5} />
          
          {/* Retained Segment (The Stable Base) */}
          <motion.circle
            cx="90" cy="90" r={radius}
            stroke={COLORS.neutral} strokeWidth="10" fill="none"
            strokeDasharray={`${retainedStroke} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.4, ease: EASE_PHYSICS, delay: 0.3 }}
            strokeLinecap="round"
          />

          {/* Churned Segment (The Risk) - Appears Second */}
          <motion.circle
            cx="90" cy="90" r={radius}
            stroke={COLORS.risk} strokeWidth="10" fill="none"
            strokeDasharray={`${churnedStroke} ${circumference}`}
            strokeDashoffset={-retainedStroke}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            strokeLinecap="round"
          />
        </svg>

        {/* Center Insight */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div 
             initial={{ opacity: 0, y: 5 }} 
             animate={{ opacity: 1, y: 0 }} 
             transition={{ delay: 1.4 }}
             className="text-center"
          >
             <span className="text-4xl font-bold text-slate-50 tracking-tight">73%</span>
             <span className="block text-xs font-semibold text-sky-400 uppercase tracking-wider mt-1">Retained</span>
          </motion.div>
        </div>
      </div>
      
      <div className="w-full mt-6 grid grid-cols-2 gap-4 border-t border-slate-800/50 pt-4">
        <div className="text-center">
            <div className="text-xs text-slate-500 mb-1">Active</div>
            <div className="text-lg font-semibold text-slate-200">5,174</div>
        </div>
        <div className="text-center">
            <div className="text-xs text-slate-500 mb-1">Churned</div>
            <div className="text-lg font-semibold text-rose-300">1,869</div>
        </div>
      </div>
    </motion.div>
  )
}

function DriverAnalysis() {
  return (
    <motion.div 
      variants={VARIANTS.item} 
      className="col-span-1 lg:col-span-3 p-8 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
           <h3 className="text-lg font-semibold text-slate-200">Strategic Impact Analysis</h3>
           <p className="text-sm text-slate-400">Primary drivers correlated with recent churn events</p>
        </div>
        <button className="text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors border border-sky-500/30 px-3 py-1.5 rounded-md hover:bg-sky-500/10">
            View Root Cause Report &rarr;
        </button>
      </div>

      <div className="space-y-6">
        {drivers.map((driver, i) => (
          <div key={driver.label} className="group grid grid-cols-12 gap-6 items-center">
            
            {/* Label */}
            <div className="col-span-4 lg:col-span-3 text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors">
              {driver.label}
            </div>
            
            {/* Visual Bar */}
            <div className="col-span-7 lg:col-span-8 h-3 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-sky-500 to-indigo-500"
                initial={{ width: 0 }}
                animate={{ width: `${driver.value}%` }}
                transition={{ duration: 1.2, delay: 0.8 + (i * 0.1), ease: EASE_PHYSICS }}
              />
            </div>
            
            {/* Value */}
            <div className="col-span-1 text-right text-sm font-bold text-slate-200 tabular-nums">
              {driver.value}%
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

/* ---------------- DASHBOARD CONTAINER ---------------- */

export function DashboardShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section 
      ref={ref}
      className="relative min-h-screen w-full bg-[#020617] text-slate-200 py-20 px-6 font-sans selection:bg-sky-500/30"
    >
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-sky-900/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={VARIANTS.container}
          className="space-y-6"
        >
          
          {/* HEADER LAYER */}
          <motion.div variants={VARIANTS.item} className="flex justify-between items-end pb-8 border-b border-slate-800/60">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
                    Executive View
                 </div>
                 <div className="h-px w-8 bg-slate-800" />
              </div>
              <h1 className="text-4xl font-bold text-white tracking-tight">Retention Intelligence</h1>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                    <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Data Freshness</div>
                    <div className="text-sm text-emerald-400 font-semibold flex items-center justify-end gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Live Stream
                    </div>
                </div>
            </div>
          </motion.div>

          {/* KPI LAYER */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {kpis.map((kpi) => <KpiCard key={kpi.label} data={kpi} />)}
          </div>

          {/* INSIGHT LAYER */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <MomentumChart />
            <CompositionDonut />
          </div>

          {/* ACTION LAYER */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <DriverAnalysis />
          </div>

        </motion.div>
      </div>
    </section>
  )
}
