"use client"

import React, { useRef } from "react"
import { motion, useInView, Variants } from "framer-motion"
import { Target, BarChart3, Search, Lightbulb } from "lucide-react"

// --- DATA STRUCTURE ---
const steps = [
  {
    icon: Target,
    title: "Define the Business Goal",
    description: "Clarifying what the business actually wants—revenue growth, churn reduction, or efficiency—before touching any dashboard.",
    outcome: "Prevents solving the wrong problem"
  },
  {
    icon: BarChart3,
    title: "Translate Goal into Metrics",
    description: "Identifying the few metrics that truly reflect success instead of tracking everything available in the data.",
    outcome: "Avoids vanity metrics"
  },
  {
    icon: Search,
    title: "Analyze Patterns & Risks",
    description: "Exploring trends, segments, and anomalies to understand what is driving performance—not just what changed.",
    outcome: "Separates cause from coincidence"
  },
  {
    icon: Lightbulb,
    title: "Recommend Actions",
    description: "Converting insights into clear actions stakeholders can take, with expected impact and limitations explained.",
    outcome: "Enables decisive execution"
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

// --- SUB-COMPONENT: PIPELINE CONNECTOR ---
const PipelineConnector = ({ delay }: { delay: number }) => {
  return (
    <motion.div 
      className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[1px] bg-gradient-to-r from-slate-700 to-slate-800 z-0 origin-left"
      variants={VARIANTS.connector}
      transition={{ delay }}
    />
  )
}

// --- MAIN COMPONENT ---
export function DecisionMakingFramework() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-28 px-6 bg-slate-950 overflow-hidden">
      
      {/* 1. THINKING MODE ACTIVATION (Visual Reset) */}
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
            How I Think About Business Problems
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-slate-400 text-lg max-w-3xl mx-auto"
          >
            A structured approach I follow before touching any dashboard or model.
          </motion.p>
        </motion.div>

        {/* 3. SEQUENTIAL COGNITIVE PIPELINE */}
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

                {/* Pipeline Connector (Desktop Only) */}
                {!isLast && <PipelineConnector delay={0.6 + (index * 0.3)} />}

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

