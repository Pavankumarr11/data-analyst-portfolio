"use client"

import React, { useRef } from "react"
import { motion, useInView, Variants } from "framer-motion"
import { HelpCircle, Database, BarChart3, Target } from "lucide-react"

// --- DATA STRUCTURE ---
const steps = [
  {
    icon: HelpCircle,
    title: "Start With the Business Question",
    description: "Understanding the real business problem—revenue loss, churn risk, or inefficiency—before touching any data.",
    outcome: "Prevents solving the wrong problem"
  },
  {
    icon: Database,
    title: "Identify the Right Data & Metrics",
    description: "Filtering for relevant datasets and decision-making metrics instead of tracking everything available.",
    outcome: "Reduces noise and metric overload"
  },
  {
    icon: BarChart3,
    title: "Analyze Patterns & Validate Insights",
    description: "Using SQL, Python, and logic to identify trends, validate assumptions, and separate signal from noise.",
    outcome: "Separates signal from coincidence"
  },
  {
    icon: Target,
    title: "Recommend Clear Actions",
    description: "Translating insights into specific strategies—retention plans or process fixes—that stakeholders can act on.",
    outcome: "Enables confident execution"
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
        staggerChildren: 0.3, // Slow, deliberate sequence
        delayChildren: 0.2
      }
    }
  },
  item: {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: EASE_HEAVY } 
    }
  },
  connector: {
    hidden: { scaleX: 0, opacity: 0 },
    visible: { 
      scaleX: 1, 
      opacity: 1, 
      transition: { duration: 0.8, ease: "circOut" } 
    }
  }
}

// --- SUB-COMPONENT: FLOW CONNECTOR ---
const FlowConnector = ({ delay }: { delay: number }) => {
  return (
    <motion.div 
      className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[1px] bg-gradient-to-r from-slate-700 to-slate-800 z-0 origin-left"
      variants={VARIANTS.connector}
      transition={{ delay }}
    />
  )
}

// --- MAIN COMPONENT ---
export function HowIAnalyze() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-28 px-6 bg-slate-950 overflow-hidden">
      
      {/* 1. COGNITIVE FOCUS BEAM (Visual Reset) */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={isInView ? { opacity: [0, 0.5, 0], scaleY: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-sky-500/20 to-transparent pointer-events-none z-0"
      />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* 2. HEADER: STRATEGIC FRAMING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE_HEAVY }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            How I Approach Data Problems
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-slate-400 text-lg max-w-3xl mx-auto"
          >
            A methodical process focused on business decisions, not just dashboards.
          </motion.p>
        </motion.div>

        {/* 3. SEQUENTIAL INTELLIGENCE PIPELINE */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={VARIANTS.container}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        >
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1
            
            return (
              <motion.div
                key={step.title}
                variants={VARIANTS.item}
                className={`
                  group relative flex flex-col h-full rounded-2xl p-6 border 
                  bg-gradient-to-b from-slate-900 to-slate-950 
                  transition-colors duration-300
                  ${isLast ? "border-emerald-500/20 hover:border-emerald-500/30" : "border-slate-800 hover:border-slate-700"}
                `}
              >
                {/* Surface Highlight */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Flow Connector (Desktop Only) */}
                {!isLast && <FlowConnector delay={0.6 + (index * 0.3)} />}

                {/* Icon: Symbolic Marker */}
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.4 + (index * 0.3), duration: 0.5, ease: EASE_HEAVY }}
                  className={`
                    w-12 h-12 rounded-xl mb-6 flex items-center justify-center 
                    ${isLast ? "bg-emerald-500/10 text-emerald-400" : "bg-sky-500/10 text-sky-400"}
                  `}
                >
                  <step.icon className="w-6 h-6" />
                </motion.div>

                {/* Content */}
                <h3 className="text-white text-lg font-semibold mb-3 tracking-tight group-hover:text-sky-100 transition-colors">
                  {step.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 group-hover:text-slate-300 transition-colors">
                  {step.description}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-800/50">
                  {/* Outcome Context: The Proof */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 + (index * 0.3), duration: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <div className={`w-1 h-1 rounded-full ${isLast ? "bg-emerald-500" : "bg-slate-600"}`} />
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-tight">
                        {step.outcome}
                    </span>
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

