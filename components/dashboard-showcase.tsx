
"use client"

import React, { useRef, useEffect, useState } from "react"
import { 
  motion, 
  useInView, 
  animate, // <--- Added this missing import
  Variants 
} from "framer-motion"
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
  background: "#020617",
  surface:    "#0f172a",
  border:     "#1e293b",
  neutral:    "#38bdf8", 
  risk:       "#fb7185", 
  stable:     "#34d399", 
  context:    "#94a3b8", 
  ink:        "#f8fafc"  
}

// --- MOTION PHYSICS ---
const EASE_MECHANICAL = [0.25, 0.1, 0.25, 1.0] // Heavy start, precision stop

// Variants handling re-entry logic (hidden <-> visible)
const VARIANTS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
        when: "beforeChildren"
      }
    }
  },
  item: {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: EASE_MECHANICAL } 
    }
  }
}

// --- UTILITY: INTELLIGENT COUNT UP (RE-ENTRY SAFE) ---
function CountUp({ value, className, delay = 0 }: { value: string, className?: string, delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.5 }) // Re-trigger on entry
  
  const numValue = parseFloat(value.replace(/[^0-9.]/g, ""))
  const suffix = value.replace(/[0-9.,]/g, "")
  const hasComma = value.includes(",")
  
  useEffect(() => {
    if (!ref.current) return

    // RESET on exit
    if (!isInView) {
       ref.current.textContent = "0" + suffix
       return
    }

    // PLAY on enter
    const controls = animate(0, numValue, {
      duration: 1.2,
      delay: delay,
      ease: EASE_MECHANICAL,
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = latest.toLocaleString('en-US', {
            minimumFractionDigits: value.includes(".") ? 1 : 0,
            maximumFractionDigits: value.includes(".") ? 1 : 0,
            useGrouping: hasComma
          }) + suffix
        }
      }
    })

    return () => controls.stop()
  }, [isInView, numValue, suffix, hasComma, value, delay])

  return <span ref={ref} className={className}>{0 + suffix}</span>
}

// --- SUB-COMPONENTS ---

function KpiCard({ data }: { data: any }) {
  const isPositiveContext = data.trendDir === 'up' || (data.trendDir === 'down' && data.alert)

  return (
    <motion.div 
      variants={VARIANTS.item}
      className="group relative p-6 rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm"
    >
      {data.alert && (
        <div className="absolute inset-0 bg-rose-500/5 rounded-xl pointer-events-none" />
      )}
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className={`p-2 rounded-lg ${data.alert ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-800 text-slate-400'}`}>
          <data.icon size={18} strokeWidth={2} />
        </div>
        
        {data.trend && (
          <div className="flex flex-col items-end">
             <motion.div 
               variants={{
                 hidden: { opacity: 0, x: -5 },
                 visible: { opacity: 1, x: 0, transition: { delay: 0.4 } }
               }}
               className={`flex items-center gap-1 text-sm font-semibold ${isPositiveContext ? 'text-emerald-400' : 'text-slate-400'}`}
             >
                {data.trend}
                {data.trendDir === 'down' ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
             </motion.div>
             <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">MoM</span>
          </div>
        )}
      </div>

      <div className="space-y-1 relative z-10">
        <div className="text-3xl font-bold text-slate-50 tracking-tight">
           <CountUp value={data.value} />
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
  const trendData = [32, 30, 28, 27, 25, 24, 23, 22]
  const max = Math.max(...trendData) * 1.15
  const min = Math.min(...trendData) * 0.8
  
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
              <stop offset="0%" stopColor={COLORS.risk} />
              <stop offset="100%" stopColor={COLORS.neutral} />
            </linearGradient>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.neutral} stopOpacity={0.15} />
              <stop offset="100%" stopColor={COLORS.neutral} stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Grid */}
          <motion.g variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8 } } }}>
            <line x1="0" x2={width} y1={height} y2={height} stroke={COLORS.border} strokeWidth="1" />
            <line x1="0" x2={width} y1={0} y2={0} stroke={COLORS.border} strokeDasharray="4 4" strokeWidth="1" opacity={0.5} />
          </motion.g>
          
          {/* Target Line */}
          <motion.g 
            variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { delay: 0.4, duration: 0.8 } } }}
          >
            <line x1="0" x2={width} y1={height * 0.8} y2={height * 0.8} stroke={COLORS.stable} strokeDasharray="6 6" strokeWidth="1.5" opacity={0.4} />
            <text x={width} y={(height * 0.8) - 8} textAnchor="end" className="fill-emerald-500/50 text-[10px] font-mono uppercase">Target (20%)</text>
          </motion.g>

          {/* Area Fill */}
          <motion.path
            d={`M0,${height} L${points} L${width},${height} Z`}
            fill="url(#areaGradient)"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 1, delay: 0.2 } } }}
          />

          {/* Strategic Data Draw + Tension Release */}
          <motion.path
            d={`M${points}`}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
                hidden: { pathLength: 0, opacity: 0, y: 0 },
                visible: { 
                  pathLength: 1, 
                  opacity: 1,
                  // Kinetic Tension Release: Draw -> Dip -> Settle
                  y: [0, 0, 4, 0], 
                  transition: { 
                    pathLength: { duration: 1.2, ease: "circOut" },
                    y: { delay: 1.2, duration: 0.8, ease: "backOut" } 
                  }
                }
            }}
          />
          
          {/* Pulse Point */}
          <motion.circle 
            cx={width} 
            cy={height - ((trendData[trendData.length-1] - min) / (max - min)) * height} 
            r="4" 
            fill={COLORS.background}
            stroke={COLORS.neutral}
            strokeWidth="3"
            variants={{
                hidden: { scale: 0, opacity: 0 },
                visible: { scale: 1, opacity: 1, transition: { delay: 1.4, type: "spring" } }
            }}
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
        {/* Rotational Authority */}
        <motion.svg 
            viewBox="0 0 180 180" 
            className="w-full h-full"
            variants={{
                hidden: { rotate: -45, opacity: 0 },
                visible: { rotate: -90, opacity: 1, transition: { duration: 1.4, ease: EASE_MECHANICAL } }
            }}
        >
          <circle cx="90" cy="90" r={radius} stroke={COLORS.border} strokeWidth="10" fill="none" opacity={0.5} />
          
          <motion.circle
            cx="90" cy="90" r={radius}
            stroke={COLORS.neutral} strokeWidth="10" fill="none"
            strokeDasharray={`${retainedStroke} ${circumference}`}
            variants={{
                hidden: { strokeDashoffset: circumference },
                visible: { strokeDashoffset: 0, transition: { duration: 1.2, ease: "circOut", delay: 0.2 } }
            }}
            strokeLinecap="butt" 
          />

          <motion.circle
            cx="90" cy="90" r={radius}
            stroke={COLORS.risk} strokeWidth="10" fill="none"
            strokeDasharray={`${churnedStroke} ${circumference}`}
            strokeDashoffset={-retainedStroke}
            variants={{
                hidden: { opacity: 0, strokeDashoffset: circumference },
                visible: { opacity: 1, strokeDashoffset: -retainedStroke, transition: { duration: 0.8, delay: 0.8, ease: "circOut" } }
            }}
            strokeLinecap="butt"
          />
        </motion.svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div 
             variants={{
                 hidden: { opacity: 0, scale: 0.9 },
                 visible: { opacity: 1, scale: 1, transition: { delay: 1, ease: "backOut" } }
             }}
             className="text-center"
          >
             <span className="text-4xl font-bold text-slate-50 tracking-tight">
                 <CountUp value="73%" delay={1} />
             </span>
             <span className="block text-xs font-semibold text-sky-400 uppercase tracking-wider mt-1">Retained</span>
          </motion.div>
        </div>
      </div>
      
      <div className="w-full mt-6 grid grid-cols-2 gap-4 border-t border-slate-800/50 pt-4">
        <div className="text-center">
            <div className="text-xs text-slate-500 mb-1">Active</div>
            <div className="text-lg font-semibold text-slate-200">
               <CountUp value="5,174" delay={0.2} />
            </div>
        </div>
        <div className="text-center">
            <div className="text-xs text-slate-500 mb-1">Churned</div>
            <div className="text-lg font-semibold text-rose-300">
               <CountUp value="1,869" delay={0.2} />
            </div>
        </div>
      </div>
    </motion.div>
  )
}

function DriverAnalysis() {
  const drivers = [
    { label: "Short Tenure (<3mo)", value: 90 },
    { label: "Tech Support Friction", value: 78 },
    { label: "Month-to-Month Contract", value: 72 },
    { label: "Pricing Sensitivity", value: 55 },
  ]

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
            <motion.div 
               className="col-span-4 lg:col-span-3 text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors"
               variants={{
                   hidden: { opacity: 0 },
                   visible: { opacity: 1, transition: { delay: 0.3 + (i * 0.1) } }
               }}
            >
              {driver.label}
            </motion.div>
            
            <div className="col-span-7 lg:col-span-8 h-3 bg-slate-800 rounded-sm overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-sky-500 to-indigo-500"
                // Causal Build: Overshoot then settle
                variants={{
                    hidden: { width: "0%" },
                    visible: { 
                        width: [`0%`, `${driver.value * 1.02}%`, `${driver.value}%`],
                        transition: { duration: 1.2, delay: 0.4 + (i * 0.1), times: [0, 0.7, 1], ease: "circOut" }
                    }
                }}
              />
            </div>
            
            <div className="col-span-1 text-right text-sm font-bold text-slate-200 tabular-nums">
               <motion.span
                 variants={{
                     hidden: { opacity: 0.3 },
                     visible: { opacity: 1, color: "#e2e8f0", transition: { delay: 1.4 + (i * 0.1), duration: 0.5 } }
                 }}
               >
                 <CountUp value={`${driver.value}%`} delay={0.8 + (i * 0.1)} />
               </motion.span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// --- MAIN EXPORT ---

export function DashboardShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.25 }) // REENTRY INTELLIGENCE ENABLED

  const kpis = [
    { label: "Total Customers", value: "7,043", trend: "+2.4%", trendDir: "up", icon: Users },
    { label: "Churn Rate", value: "27.0%", trend: "-1.2%", trendDir: "down", icon: Activity, alert: true },
    { label: "Risk Segment", value: "1,869", sub: "Requires intervention", icon: AlertTriangle, color: "text-rose-400" },
    { label: "Avg Tenure", value: "32.3 mo", sub: "Lifetime Value Stable", icon: Clock },
  ]

  return (
    <section 
      ref={ref}
      className="relative min-h-screen w-full bg-[#020617] text-slate-200 py-20 px-6 font-sans selection:bg-sky-500/30"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-sky-900/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={VARIANTS.container}
          className="space-y-6"
        >
          {/* Header */}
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

          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {kpis.map((kpi) => <KpiCard key={kpi.label} data={kpi} />)}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <MomentumChart />
            <CompositionDonut />
          </div>

          {/* Drivers */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <DriverAnalysis />
          </div>

        </motion.div>
      </div>
    </section>
  )
}
