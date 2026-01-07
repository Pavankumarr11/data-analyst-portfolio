"use client"

import React, { useRef } from "react"
import { motion, useInView, Variants } from "framer-motion"
import { Database, Code2, BarChart3, CheckCircle, ArrowRight } from "lucide-react"

// --- DATA STRUCTURE ---
const flow = [
  {
    icon: Database,
    title: "SQL — Data Extraction",
    description: "Querying production databases to pull clean, relevant data using complex joins, CTEs, and window functions.",
    tools: ["MySQL", "PostgreSQL", "Joins", "CTEs"],
    outcome: "Enabled reliable downstream analysis"
  },
  {
    icon: Code2,
    title: "Python — Analysis & Logic",
    description: "Cleaning, validating, and structuring raw datasets using Pandas and NumPy logic before visualization.",
    tools: ["Pandas", "NumPy", "EDA", "Feature Engineering"],
    outcome: "Validated metrics before reporting"
  },
  {
    icon: BarChart3,
    title: "Power BI — Visualization",
    description: "Designing dashboards focused on KPIs, trends, and decision-making—eliminating decorative noise.",
    tools: ["DAX", "Power Query", "Data Modeling"],
    outcome: "Reduced stakeholder ambiguity"
  },
  {
    icon: CheckCircle,
    title: "Business Decision",
    description: "Converting analytical insights into strategic actions like churn prevention and cost reduction.",
    tools: ["Insights", "KPIs", "Recommendations"],
    outcome: "Actions aligned to measurable KPIs"
  },
]

// --- PHYSICS & CONSTANTS ---
const EASE_HEAVY = [0.25, 0.1, 0.25, 1.0] // Heavy friction, no bounce

const VARIANTS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Distinct sequential delay
        delayChildren: 0.3
      }
    }
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: EASE_HEAVY } 
    }
  },
  connector: {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1, 
      transition: { duration: 1, ease: "easeInOut" } 
    }
  }
}

// --- SUB-COMPONENT: PIPELINE CONNECTOR ---
// Draws a subtle arrow between cards on desktop
const PipelineConnector = ({ delay }: { delay: number }) => {
  return (
    <div className="hidden lg:flex absolute top-1/2 -right-6 w-12 items-center justify-center -translate-y-1/2 z-0">
      <svg width="40" height="24" viewBox="0 0 40 24" fill="none" className="opacity-20">
        <motion.path
          d="M0 12H35M35 12L28 5M35 12L28 19"
          stroke="url(#connector-gradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={VARIANTS.connector}
          transition={{ delay }} // Syncs with card entry
        />
        <defs>
          <linearGradient id="connector-gradient" x1="0" y1="12" x2="40" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#94a3b8" stopOpacity="0" />
            <stop offset="1" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

// --- MAIN COMPONENT ---
export function ToolsInAction() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-28 px-6 bg-slate-950 overflow-hidden">
      
      {/* 1. SYSTEM BOOT SCAN (Visual Reset) */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={isInView ? { x: "100%", opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: "linear" }}
        className="absolute top-0 bottom-0 left-0 w-64 bg-gradient-to-r from-transparent via-sky-500/5 to-transparent -skew-x-12 pointer-events-none z-0"
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* 2. HEADER: AUTHORITY & PROCESS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE_HEAVY }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Tools in Real Work
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-slate-400 text-lg max-w-3xl mx-auto"
          >
            Converting raw data into business decisions via a structured execution pipeline.
          </motion.p>
        </motion.div>

        {/* 3. EXECUTION PIPELINE (THE FLOW) */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={VARIANTS.container}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        >
          {flow.map((step, index) => {
            const isLast = index === flow.length - 1
            
            return (
              <motion.div
                key={step.title}
                variants={VARIANTS.item}
                className="group relative flex flex-col h-full rounded-2xl p-6 border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 hover:border-slate-700 transition-colors duration-300"
              >
                {/* Surface Highlight */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Step Connector (Desktop Only) */}
                {!isLast && <PipelineConnector delay={0.5 + (index * 0.2)} />}

                {/* Icon: Functional Symbol */}
                <motion.div 
                  initial={{ rotate: -10, scale: 0.9 }}
                  animate={isInView ? { rotate: 0, scale: 1 } : {}}
                  transition={{ delay: 0.4 + (index * 0.1), duration: 0.6, ease: EASE_HEAVY }}
                  className="w-12 h-12 rounded-xl mb-6 flex items-center justify-center bg-slate-800/50 border border-slate-700 group-hover:border-slate-600 transition-colors"
                >
                  <step.icon className="w-5 h-5 text-sky-400 group-hover:text-sky-300 transition-colors" />
                </motion.div>

                {/* Content */}
                <h3 className="text-white text-lg font-semibold mb-3 tracking-tight group-hover:text-sky-100 transition-colors">
                  {step.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 group-hover:text-slate-300 transition-colors">
                  {step.description}
                </p>

                <div className="mt-auto">
                  {/* Tool Chips: Micro-Confidence */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {step.tools.map((tool, i) => (
                      <motion.span
                        key={tool}
                        initial={{ opacity: 0, y: 5 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6 + (index * 0.1) + (i * 0.05), duration: 0.4 }}
                        className="px-2.5 py-1 text-[11px] font-medium rounded bg-slate-800/50 text-slate-400 border border-slate-700/50 group-hover:border-slate-600 group-hover:text-slate-300 transition-colors cursor-default"
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>

                  {/* Outcome Context: The Proof */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.0 + (index * 0.2), duration: 0.8 }}
                    className="pt-4 border-t border-slate-800/50"
                  >
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                        <span className="text-xs font-mono text-slate-500 uppercase tracking-tight">
                            {step.outcome}
                        </span>
                    </div>
                  </motion.div>
                </div>

              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}

