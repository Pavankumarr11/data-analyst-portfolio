"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Target, Layers, Terminal } from "lucide-react"

/* ---------------- STRATEGIC MANIFESTO DATA ---------------- */

const manifestoItems = [
  {
    id: "01",
    archetype: "INFRASTRUCTURE & INTEGRITY",
    role: "The Data Architect",
    title: "Pipeline Ownership",
    intent: "Objective: Zero-Defect Data Supply Chain",
    narrative:
      "I treat data as a supply chain, not a static asset. My work begins long before visualization—engineering robust schemas, handling null-logic upstream, and creating reproducible SQL transformations that survive real-world scale.",
    stack: ["dbt Core", "Snowflake", "Python/Pandas", "Airflow"],
    icon: Layers,
  },
  {
    id: "02",
    archetype: "STRATEGY & OUTCOME",
    role: "The Decision Strategist",
    title: "Outcome-Based Intelligence",
    intent: "Objective: Reduce Executive Uncertainty",
    narrative:
      "A dashboard is only successful if it alters behavior. I design interfaces that prioritize leading indicators (Pipeline Velocity) over vanity metrics, forcing users to confront the levers that actually drive revenue.",
    stack: ["KPI Architecture", "Power BI / Tableau", "DAX", "Statistical Modeling"],
    icon: Target,
  },
  {
    id: "03",
    archetype: "VELOCITY & LEVERAGE",
    role: "The Workflow Accelerator",
    title: "AI-Augmented Ops",
    intent: "Objective: Maximize Cognitive Throughput",
    narrative:
      "I don't compete with AI; I orchestrate it. I leverage LLMs to automate boilerplate syntax and anomaly detection, shifting my cognitive load from code management to strategic interpretation.",
    stack: ["LLM Integration", "Automated Reporting", "Predictive Analytics", "System Design"],
    icon: Terminal,
  },
]

/* ---------------- PHYSICS & MOTION SYSTEM ---------------- */

// "Executive Gravity" - Heavy, distinct, zero bounce.
// Feeling: Expensive, Intentional.
const executiveCurve = [0.22, 1, 0.36, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: executiveCurve },
  },
}

const lineReveal = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.5, ease: executiveCurve },
  },
}

/* ---------------- SUB-COMPONENTS ---------------- */

// The "Axiom" - Layer 1 Signal
const AxiomBanner = () => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.5, delay: 0.2 }}
    className="flex items-center gap-4 mb-12 opacity-60"
  >
    <div className="h-[1px] w-12 bg-sky-500/50" />
    <span className="font-mono text-[10px] tracking-[0.25em] text-sky-400 uppercase">
      System Axiom: Insight requires Action
    </span>
  </motion.div>
)

/* ---------------- MAIN COMPONENT ---------------- */

export function AIAnalytics() {
  const containerRef = useRef(null)

  return (
    <section
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 bg-[#020617] overflow-hidden min-h-screen flex flex-col justify-center"
    >
      {/* ---------------- BACKGROUND DEPTH ---------------- */}

      {/* Base Noise/Texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />

      {/* Structural Grid - Implies Logic */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.1]" />

      {/* Ambient Light Source */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-sky-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* LAYER 1: PRE-ENTRY SIGNAL */}
        <AxiomBanner />

        {/* LAYER 2: MANIFESTO HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32 items-end">
          <div className="lg:col-span-8">
            <motion.h1
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                visible: { transition: { staggerChildren: 0.1 } },
              }}
              className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white leading-[0.95]"
            >
              <motion.div variants={fadeUp} className="block text-slate-500">
                Analytics is a
              </motion.div>
              <motion.div variants={fadeUp} className="block">
                Business
              </motion.div>
              <motion.div variants={fadeUp} className="block text-sky-500/90 italic serif-font">
                Discipline.
              </motion.div>
            </motion.h1>
          </div>

          <div className="lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1, ease: executiveCurve }}
              className="text-lg text-slate-400 leading-relaxed border-l border-slate-800 pl-6"
            >
              I bridge the gap between raw data and executive strategy. My work demonstrates a shift from technical
              execution to <span className="text-slate-200">strategic ownership</span>.
            </motion.p>
          </div>
        </div>

        {/* LAYER 3: CAPABILITY CHAPTERS (Vertical Process) */}
        <div className="relative border-l border-slate-800 ml-3 md:ml-6 space-y-24">
          {manifestoItems.map((item, index) => (
            <Chapter key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Chapter({ item, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="relative pl-8 md:pl-16 group"
    >
      {/* Process Node Indicator */}
      <motion.div
        variants={{
          hidden: { scale: 0, opacity: 0 },
          visible: { scale: 1, opacity: 1, transition: { duration: 0.5, delay: 0.2 } },
        }}
        className="absolute -left-[5px] md:-left-[7px] top-2 w-[11px] h-[11px] md:w-[13px] md:h-[13px] rounded-full bg-slate-950 border-2 border-slate-600 group-hover:border-sky-500 group-hover:bg-sky-500 transition-colors duration-500"
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-16">
        {/* COLUMN A: IDENTITY & META */}
        <div className="space-y-6">
          <motion.div variants={fadeUp} className="flex items-center gap-3 text-slate-500">
            <span className="font-mono text-xs tracking-widest">{item.id}</span>
            <div className="h-[1px] w-8 bg-slate-800" />
            <span className="font-mono text-xs tracking-widest uppercase text-sky-500/80">{item.archetype}</span>
          </motion.div>

          <motion.h3
            variants={fadeUp}
            className="text-3xl md:text-4xl font-medium text-slate-100 group-hover:text-white transition-colors"
          >
            {item.role}
          </motion.h3>

          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400"
          >
            <item.icon className="w-3 h-3" />
            {item.intent}
          </motion.div>
        </div>

        {/* COLUMN B: NARRATIVE & PROOF */}
        <div className="space-y-8">
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-slate-400 leading-relaxed font-light">
            {item.narrative}
          </motion.p>

          <motion.div variants={fadeUp} className="pt-6 border-t border-slate-800/50 flex flex-wrap gap-x-8 gap-y-4">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="text-sm font-medium text-slate-500 group-hover:text-sky-400 transition-colors duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
