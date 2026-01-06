"use client"

import React, { useState, useRef, useEffect } from "react"
import { motion, useInView, useAnimation, useMotionTemplate, useMotionValue } from "framer-motion"
import {
  Database,
  BarChart3,
  Code,
  FileSpreadsheet,
  Sparkles,
  TrendingUp,
  GitBranch,
  Brain,
  Layers,
  Sigma,
  Filter,
  Presentation,
  CheckCircle2
} from "lucide-react"

// --- TYPES & DATA ---
// Data structure remains, but we add 'category' context implicitly through design
const skills = [
  {
    icon: Database,
    name: "SQL",
    proficiency: 95,
    description: "Complex joins, window functions, query optimization, and analytical SQL.",
  },
  {
    icon: Code,
    name: "Python",
    proficiency: 90,
    description: "pandas, NumPy, matplotlib, scikit-learn for analysis and automation.",
  },
  {
    icon: BarChart3,
    name: "Power BI",
    proficiency: 92,
    description: "Interactive dashboards, DAX measures, KPI design, and storytelling.",
  },
  {
    icon: Filter,
    name: "Power Query",
    proficiency: 90,
    description: "ETL, data cleaning, transformations, and shaping raw datasets.",
  },
  {
    icon: FileSpreadsheet,
    name: "Excel",
    proficiency: 95,
    description: "Advanced formulas, pivot tables, financial & business analysis.",
  },
  {
    icon: TrendingUp,
    name: "DAX",
    proficiency: 88,
    description: "Time intelligence, CALCULATE logic, performance-optimized measures.",
  },
  {
    icon: Sigma,
    name: "Statistics",
    proficiency: 85,
    description: "Hypothesis testing, distributions, correlation, regression basics.",
  },
  {
    icon: Layers,
    name: "Data Modeling",
    proficiency: 87,
    description: "Star schema, relationships, normalization for analytics systems.",
  },
  {
    icon: Brain,
    name: "Machine Learning",
    proficiency: 80,
    description: "Supervised models, feature engineering, model evaluation basics.",
  },
  {
    icon: Sparkles,
    name: "AI Tools",
    proficiency: 85,
    description: "ChatGPT & AI tools for automation, insight discovery, productivity.",
  },
  {
    icon: Presentation,
    name: "Data Storytelling",
    proficiency: 90,
    description: "Turning insights into clear, business-focused narratives.",
  },
  {
    icon: GitBranch,
    name: "Git & Version Control",
    proficiency: 82,
    description: "GitHub workflows, versioning analytics & dashboard projects.",
  },
]

// --- SUB-COMPONENTS ---

// The "Capacity Bar" - Replaces the standard progress bar
// Logic: Fills like a tank, not a loading screen.
const CapacityBar = ({ proficiency, delay }: { proficiency: number; delay: number }) => {
  return (
    <div className="h-2 w-full bg-slate-800/50 rounded-full overflow-hidden relative">
      {/* Background grid lines for "ruler" effect */}
      <div className="absolute inset-0 w-full h-full opacity-20" 
           style={{ backgroundImage: 'linear-gradient(90deg, transparent 90%, #000 90%)', backgroundSize: '10% 100%' }} />
      
      <motion.div
        className="h-full bg-gradient-to-r from-sky-500 to-indigo-500 relative"
        initial={{ width: 0 }}
        whileInView={{ width: `${proficiency}%` }}
        viewport={{ once: true }}
        transition={{
          duration: 1.5,
          delay: delay,
          ease: [0.22, 1, 0.36, 1], // Custom bezier for "hydraulic" feel
        }}
      >
        {/* Leading edge glow */}
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/50 blur-[2px]" />
      </motion.div>
    </div>
  )
}

// The Skill Card - "Capability Node"
const CapabilityNode = ({ skill, index, hoveredIndex, setHoveredIndex }) => {
  const isHovered = hoveredIndex === index
  const isDimmed = hoveredIndex !== null && hoveredIndex !== index
  
  // Mouse tracking for localized glow
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      onMouseMove={handleMouseMove}
      className={`relative rounded-xl bg-slate-900/40 border border-slate-800/60 p-6 transition-all duration-500 ${
        isDimmed ? "opacity-30 blur-[1px] scale-[0.98]" : "opacity-100 scale-100"
      }`}
    >
      {/* Hover Spotlight Gradient */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              350px circle at ${mouseX}px ${mouseY}px,
              rgba(56, 189, 248, 0.1),
              transparent 80%
            )
          `,
        }}
      />

      {/* Header: Icon & Name */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-lg border border-slate-700/50 bg-slate-800/50 text-slate-300 transition-colors duration-300 ${isHovered ? "text-sky-400 border-sky-500/30 bg-sky-500/10" : ""}`}>
            <skill.icon className="w-5 h-5" />
          </div>
          <h3 className={`text-lg font-semibold transition-colors duration-300 ${isHovered ? "text-white" : "text-slate-200"}`}>
            {skill.name}
          </h3>
        </div>
        
        {/* Numeric Proficiency (Monospace for data feel) */}
        <span className="font-mono text-xs font-medium text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">
          {skill.proficiency}%
        </span>
      </div>

      {/* Proficiency Visualization */}
      <div className="relative z-10 mb-4">
        <CapacityBar proficiency={skill.proficiency} delay={index * 0.05 + 0.3} />
      </div>

      {/* Description */}
      <div className="relative z-10 h-10"> {/* Fixed height for alignment */}
        <p className={`text-sm leading-relaxed transition-colors duration-300 ${isHovered ? "text-slate-300" : "text-slate-500"}`}>
          {skill.description}
        </p>
      </div>

      {/* Subtle Verified Checkmark (Only on hover) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
        className="absolute top-4 right-4"
      >
        <CheckCircle2 className="w-4 h-4 text-emerald-500/80" />
      </motion.div>
    </motion.div>
  )
}

// --- MAIN COMPONENT ---
export function SkillsExpertise() {
  const ref = useRef(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      ref={ref}
      className="relative py-28 px-6 bg-[#020617] overflow-hidden"
    >
      {/* 1. BACKGROUND SYSTEM: Calm, controlled, technical */}
      {/* A static noise texture for filmic quality */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      
      {/* Deep radial light - Anchors the section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-indigo-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* 2. HEADER: The Strategy Title */}
        <div className="mb-20 text-center md:text-left border-b border-slate-800/50 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="inline-block"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Technical <span className="text-slate-500">Skills</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col md:flex-row md:justify-between md:items-end gap-4"
          >
             <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
              A practical set of tools and technologies I use to analyze data, 
              build dashboards, and support data-driven decision-making.
            </p>
            <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-600 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Systems Operational
            </div>
          </motion.div>
        </div>

        {/* 3. THE GRID: Capability Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <CapabilityNode
              key={skill.name}
              skill={skill}
              index={index}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
            />
          ))}
        </div>
        
      </div>
    </section>
  )
}
