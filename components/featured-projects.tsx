"use client"

import React, { useState, useRef } from "react"
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion"
import {
  ArrowUpRight,
  BarChart3,
  Target,
  Zap,
  Layers,
} from "lucide-react"

/* ---------------- DATA ---------------- */

const projects = [
  {
    title: "E-Commerce Revenue Analysis",
    problem: "Company losing $2M annually due to cart abandonment",
    insight: "62% of abandonments occurred at shipping cost reveal",
    impact: "Recovered $560K in Q1",
    tags: ["SQL", "Python", "Power BI"],
  },
  {
    title: "Customer Churn Prediction",
    problem: "Subscription churn reached 24% annually",
    insight: "Users inactive in first 30 days are 5× more likely to churn",
    impact: "Reduced churn by 18%",
    tags: ["Python", "SQL", "ML"],
  },
  {
    title: "Supply Chain Optimization",
    problem: "Frequent stockouts & overstock losses",
    insight: "40% of SKUs had incorrect reorder points",
    impact: "Saved $1.2M in inventory cost",
    tags: ["Excel", "Python", "DAX"],
  },
  {
    title: "Marketing Attribution Model",
    problem: "Unclear ROI across marketing channels",
    insight: "Email retargeting delivered 3× higher ROI",
    impact: "34% conversion lift",
    tags: ["SQL", "Python", "Power BI"],
  },
]

/* ---------------- BADGE ---------------- */

const TechBadge = ({ children }) => (
  <span className="px-2 py-1 text-[10px] uppercase tracking-wider font-semibold text-slate-400 border border-slate-800 rounded bg-slate-900/50">
    {children}
  </span>
)

/* ---------------- CARD ---------------- */

function ProjectCard({
  project,
  index,
  hoveredIndex,
  setHoveredIndex,
}) {
  const isDimmed = hoveredIndex !== null && hoveredIndex !== index

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      onMouseMove={handleMouseMove}
      className="relative group rounded-xl border border-slate-800 bg-slate-950 overflow-hidden"
    >
      {/* INNER LAYER (BLUR APPLIED HERE) */}
      <div
        className={`h-full transition-all duration-500 ease-out ${
          isDimmed
            ? "opacity-40 blur-md scale-[0.98]"
            : "opacity-100 blur-0 scale-100"
        }`}
      >
        {/* SPOTLIGHT */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition duration-300"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                600px circle at ${mouseX}px ${mouseY}px,
                rgba(56,189,248,0.12),
                transparent 80%
              )
            `,
          }}
        />

        {/* CONTENT */}
        <div className="relative z-10 p-6 h-full flex flex-col">
          {/* HEADER */}
          <div className="flex justify-between items-start mb-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-100">
                {project.title}
              </h3>
              <div className="flex gap-2 flex-wrap">
                {project.tags.map((tag) => (
                  <TechBadge key={tag}>{tag}</TechBadge>
                ))}
              </div>
            </div>
            <div className="p-2 rounded-full border border-slate-800 text-slate-500 group-hover:text-white group-hover:border-slate-600 transition">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          {/* BODY */}
          <div className="space-y-4 flex-grow mb-8">
            <div className="pl-4 border-l-2 border-slate-800">
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-1 flex items-center gap-1">
                <Target className="w-3 h-3" /> Challenge
              </p>
              <p className="text-sm text-slate-400">
                {project.problem}
              </p>
            </div>

            <div className="pl-4 border-l-2 border-slate-800">
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-1 flex items-center gap-1">
                <Layers className="w-3 h-3" /> Strategic Insight
              </p>
              <p className="text-sm text-slate-300 font-medium">
                {project.insight}
              </p>
            </div>
          </div>

          {/* FOOTER */}
          <div className="pt-4 border-t border-slate-800">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-500">
                <BarChart3 className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500">
                Business Impact
              </span>
            </div>

            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              {project.impact}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ---------------- MAIN ---------------- */

export function FeaturedProjects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-32 bg-[#020617] overflow-hidden"
    >
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 text-sky-500 mb-2">
            <Zap className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest">
              Selected Case Studies
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Evidence of <br />
            <span className="text-slate-500">Business Impact</span>
          </h2>
        </motion.div>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            project={project}
            index={index}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
          />
        ))}
      </div>
    </section>
  )
}
