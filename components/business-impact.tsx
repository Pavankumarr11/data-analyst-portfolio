"use client"

import { motion, useInView, animate } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { TrendingUp, ShieldCheck, Zap, LineChart } from "lucide-react"

// --- CONSTANTS ---
const EASE_HEAVY = [0.25, 0.1, 0.25, 1.0] // Heavy friction, decisive stop

// --- UTILITY: COUNT UP ---
function CountUp({
  value,
  suffix = "",
  delay = 0,
  trigger
}: {
  value: number
  suffix?: string
  delay?: number
  trigger: boolean // Controlled by parent view state
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return

    // Reset on exit
    if (!trigger) {
      ref.current.textContent = "0" + suffix
      return
    }

    // Computed delay: Wait for card entry + sequential delay
    const controls = animate(0, value, {
      duration: 1.4,
      delay: delay,
      ease: [0.16, 1, 0.3, 1], // Fast initial ramp, precision settle
      onUpdate(latest) {
        if (ref.current) {
          ref.current.textContent =
            Math.round(latest).toLocaleString("en-IN") + suffix
        }
      },
      // Micro-flash on completion
      onComplete() {
         if(ref.current) {
             ref.current.style.color = "#ffffff"
             // Use CSS animation for flash via class or simple setTimeout fallback style toggle
             // Simplified for this context: slightly brighter white is default, maybe text-shadow?
         }
      }
    })

    return () => controls.stop()
  }, [trigger, value, suffix, delay])

  return <span ref={ref} className="tabular-nums tracking-tight">0{suffix}</span>
}

// --- SUB-COMPONENT: IMPACT CARD ---
function ImpactCard({
  icon: Icon,
  title,
  value,
  suffix,
  description,
  context,
  color,
  iconColor,
  index,
  parentInView
}: any) {
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={parentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.15, 
        ease: EASE_HEAVY 
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`
        group relative rounded-2xl p-6 
        bg-gradient-to-b from-slate-900 to-slate-950
        border border-slate-800 hover:border-slate-600/50 
        transition-all duration-300
      `}
    >
      {/* Premium Surface: Inner Gradient & Highlight */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Icon: Machined Movement */}
      <motion.div
        initial={{ rotate: -8, scale: 0.9 }}
        animate={parentInView ? { rotate: 0, scale: 1 } : { rotate: -8, scale: 0.9 }}
        transition={{ 
            delay: 0.2 + (index * 0.1), 
            duration: 0.5, 
            type: "spring", 
            stiffness: 200,
            damping: 20 
        }}
        className={`w-12 h-12 rounded-lg mb-6 flex items-center justify-center bg-gradient-to-br ${color} shadow-inner group-hover:saturate-150 transition-all`}
      >
        <Icon className={`w-6 h-6 ${iconColor}`} />
      </motion.div>

      {/* Header */}
      <h3 className="text-slate-200 text-lg font-semibold mb-1 tracking-tight group-hover:text-white transition-colors">
          {title}
      </h3>

      {/* Value with Computation Moment */}
      <p className="text-3xl font-bold text-white mb-2 leading-none">
        <CountUp 
            value={value} 
            suffix={suffix} 
            trigger={parentInView} 
            delay={0.5 + (index * 0.15)} 
        />
      </p>

      {/* Contextual Logic */}
      <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-4 border-l-2 border-slate-800 pl-2">
          {context}
      </div>

      {/* Description: Micro-interaction */}
      <motion.p 
        className="text-slate-400 text-sm leading-relaxed"
        variants={{
            rest: { y: 0 },
            hover: { y: -2, color: "#cbd5e1" }
        }}
        // Parent hover propagates to children variants automatically if names match, 
        // but we need direct control here since parent triggers this.
        // Actually, parent `whileHover` works best if we don't put it on the parent motion prop but rely on CSS or child variants.
        // Simplified: relying on group-hover for color, motion for y.
      >
        {description}
      </motion.p>
    </motion.div>
  )
}

// --- MAIN EXPORT ---
export function BusinessImpact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.2 }) // Re-trigger enabled

  return (
    <section ref={ref} className="relative py-28 px-6 bg-slate-950 overflow-hidden">
      
      {/* 1. SYSTEM SCAN (System Initialized) */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={isInView ? { x: "100%" } : { x: "-100%" }}
        transition={{ duration: 0.8, ease: "linear" }}
        className="absolute top-0 bottom-0 left-0 w-48 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 pointer-events-none z-0"
      />

      <motion.div 
        className="max-w-6xl mx-auto relative z-10"
        initial={{ opacity: 0, filter: "brightness(0.5)" }}
        animate={isInView ? { opacity: 1, filter: "brightness(1)" } : { opacity: 0, filter: "brightness(0.5)" }}
        transition={{ duration: 1 }}
      >

        {/* 2. HEADER: AUTHORITY BUILD */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ y: 20, opacity: 0, letterSpacing: "0.05em" }}
            animate={isInView ? { y: 0, opacity: 1, letterSpacing: "-0.02em" } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE_HEAVY }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Business Impact Delivered
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-slate-400 text-lg max-w-3xl mx-auto"
          >
            Real analytics work focused on measurable outcomes, not just charts.
          </motion.p>
        </div>

        {/* 3. CARDS: SEQUENTIAL LOGIC */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ImpactCard
                index={0}
                parentInView={isInView}
                icon={TrendingUp}
                title="Revenue Protected"
                value={2300000}
                suffix="+"
                description="Identified churn & leakage risks using cohort and funnel analysis"
                context="Annualized projection"
                color="from-emerald-500/20 to-emerald-900/10"
                iconColor="text-emerald-400"
            />
            <ImpactCard
                index={1}
                parentInView={isInView}
                icon={LineChart}
                title="Churn Reduced"
                value={28}
                suffix="%"
                description="Early-risk segmentation and retention-focused insights"
                context="Post-intervention delta"
                color="from-sky-500/20 to-sky-900/10"
                iconColor="text-sky-400"
            />
            <ImpactCard
                index={2}
                parentInView={isInView}
                icon={ShieldCheck}
                title="Fraud Detected"
                value={93}
                suffix="+"
                description="Exposed abnormal delay buckets and fraud-heavy claim types"
                context="Confirmed cases (Q3)"
                color="from-rose-500/20 to-rose-900/10"
                iconColor="text-rose-400"
            />
            <ImpactCard
                index={3}
                parentInView={isInView}
                icon={Zap}
                title="Reporting Speed"
                value={70}
                suffix="%"
                description="Automated dashboards replacing manual reporting workflows"
                context="Efficiency gain"
                color="from-indigo-500/20 to-indigo-900/10"
                iconColor="text-indigo-400"
            />
        </div>

      </motion.div>
    </section>
  )
}