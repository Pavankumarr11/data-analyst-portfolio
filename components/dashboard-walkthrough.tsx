"use client"

import React, { useState, useRef } from "react"
import { motion, useInView, Variants } from "framer-motion"
import { BarChart3, Users, AlertTriangle, ArrowRight } from "lucide-react"

// --- DATA & CONTENT STRATEGY ---
const walkthrough = [
  {
    id: "overview",
    label: "QUESTION",
    icon: Users,
    title: "Customer Overview",
    description: "I start by grounding the stakeholder: Who are we looking at? What is the total scale? This aligns everyone before diving deep.",
    color: "from-blue-500/20 to-indigo-500/20",
    glow: "group-hover:shadow-blue-500/20",
    iconColor: "text-blue-400"
  },
  {
    id: "analysis",
    label: "SIGNAL",
    icon: BarChart3,
    title: "Trend & Pattern Analysis",
    description: "I guide them through the 'Why'. We look at tenure curves and monthly shifts to separate noise from actual behavioral change.",
    color: "from-indigo-500/20 to-violet-500/20",
    glow: "group-hover:shadow-indigo-500/20",
    iconColor: "text-indigo-400"
  },
  {
    id: "action",
    label: "DECISION",
    icon: AlertTriangle,
    title: "Risk & Actionable Insights",
    description: "I end with the 'So What'. I highlight specific high-risk segments and propose immediate retention actions.",
    color: "from-rose-500/20 to-orange-500/20",
    glow: "group-hover:shadow-rose-500/20",
    iconColor: "text-rose-400"
  },
]

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

export function DashboardWalkthrough() {
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="relative py-32 px-6 bg-[#020617] overflow-hidden">
      
      {/* 1. AMBIENT CONTEXT LAYER */}
      {/* A subtle gradient orb that moves with focus could be here, but let's keep it clean for "consulting grade" */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-slate-900/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* 2. HEADER: SETTING THE STAGE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-widest text-slate-400 border border-slate-800 rounded-full bg-slate-900/50">
            NARRATIVE APPROACH
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            How I Explain Dashboards
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Stakeholders don't need more charts. They need a guided path from <span className="text-white font-medium">confusion</span> to <span className="text-white font-medium">conclusion</span>.
          </p>
        </motion.div>

        {/* 3. THE NARRATIVE PIPELINE */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 relative"
        >
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[4.5rem] left-0 w-full h-[2px] bg-gradient-to-r from-slate-800 via-slate-800 to-slate-900 -z-10" />

          {walkthrough.map((step, index) => {
            const isActive = activeStep === index
            const isBlur = activeStep !== null && activeStep !== index

            return (
              <motion.div
                key={step.title}
                variants={itemVariants}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
                className={`
                  relative group p-8 rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm
                  transition-all duration-500 cursor-default
                  ${isActive ? "scale-[1.02] border-slate-600 bg-slate-900 z-10 shadow-2xl" : ""}
                  ${isBlur ? "opacity-50 blur-[1px]" : "opacity-100"}
                `}
              >
                {/* Step Indicator */}
                <div className="flex items-center justify-between mb-8">
                  <span className={`text-xs font-mono tracking-widest ${step.iconColor}`}>
                    0{index + 1} — {step.label}
                  </span>
                  {index !== 2 && (
                    <ArrowRight className="w-4 h-4 text-slate-700 hidden md:block" />
                  )}
                </div>

                {/* Meaningful Icon Motion */}
                <div className={`
                  w-14 h-14 rounded-xl flex items-center justify-center mb-6
                  bg-gradient-to-br ${step.color} border border-white/5
                  ${step.glow} transition-shadow duration-500
                `}>
                  {index === 0 && (
                    // Step 1: Scale/Breath (Overview)
                    <motion.div
                      animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <step.icon className={`w-7 h-7 ${step.iconColor}`} />
                    </motion.div>
                  )}
                  {index === 1 && (
                    // Step 2: Horizontal Flow (Trend)
                    <motion.div
                      animate={isActive ? { x: [-2, 2, -2] } : {}}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <step.icon className={`w-7 h-7 ${step.iconColor}`} />
                    </motion.div>
                  )}
                  {index === 2 && (
                    // Step 3: Alert Pulse (Action)
                    <motion.div
                      animate={isActive ? { opacity: [1, 0.6, 1] } : {}}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <step.icon className={`w-7 h-7 ${step.iconColor}`} />
                    </motion.div>
                  )}
                </div>

                {/* Content */}
                <h3 className={`text-xl font-bold mb-3 transition-colors ${isActive ? "text-white" : "text-slate-200"}`}>
                  {step.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.description}
                </p>

                {/* Active State Bottom Highlight */}
                <div className={`
                  absolute bottom-0 left-0 h-[2px] bg-gradient-to-r ${step.color.replace('/20', '')}
                  transition-all duration-500 ease-out
                  ${isActive ? "w-full opacity-100" : "w-0 opacity-0"}
                `} />
              </motion.div>
            )
          })}
        </motion.div>

        {/* 4. FOOTER SIGNAL (HIRED STATE) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-xs font-mono text-slate-600 uppercase tracking-widest">
            Outcome: Analysis paralaysis removed. Action taken.
          </p>
        </motion.div>

      </div>
    </section>
  )
}