"use client"

import { motion, useMotionTemplate, useMotionValue } from "framer-motion"
import { ArrowUpRight, Calendar, Layers } from "lucide-react"
import { MouseEvent } from "react"

// --- DATA ---
const projects = [
  {
    title: "Revenue Forecasting Model",
    description:
      "Developed a machine learning model that predicts quarterly revenue with 94% accuracy, enabling proactive resource allocation.",
    tags: ["Python", "scikit-learn", "XGBoost"],
    impact: "+$12M Revenue Optimization",
    year: "2024",
    gradient: "from-emerald-400 to-cyan-400",
  },
  {
    title: "Customer Churn Analysis",
    description:
      "Built comprehensive churn prediction system identifying at-risk customers 60 days in advance, reducing churn by 23%.",
    tags: ["R", "SQL", "Tableau"],
    impact: "23% Churn Reduction",
    year: "2023",
    gradient: "from-orange-400 to-rose-400",
  },
  {
    title: "Executive Dashboard Suite",
    description:
      "Created real-time analytics dashboard consolidating 15+ data sources into actionable KPIs for C-level executives.",
    tags: ["Power BI", "Azure", "Python"],
    impact: "70% Faster Reporting",
    year: "2023",
    gradient: "from-blue-400 to-indigo-400",
  },
  {
    title: "Market Segmentation Study",
    description:
      "Conducted in-depth analysis of customer segments across 5 markets, identifying $8M in untapped revenue opportunities.",
    tags: ["Python", "Pandas", "Plotly"],
    impact: "$8M New Opportunities",
    year: "2022",
    gradient: "from-purple-400 to-pink-400",
  },
  {
    title: "Pricing Optimization Engine",
    description:
      "Designed dynamic pricing model using competitive analysis and demand forecasting, improving margins by 18%.",
    tags: ["Python", "SQL", "Airflow"],
    impact: "18% Margin Improvement",
    year: "2022",
    gradient: "from-yellow-400 to-amber-400",
  },
  {
    title: "Supply Chain Analytics",
    description:
      "Analyzed logistics data to identify bottlenecks and optimize routes, reducing delivery times by 15%.",
    tags: ["SQL", "Tableau", "Excel"],
    impact: "15% Faster Delivery",
    year: "2021",
    gradient: "from-teal-400 to-green-400",
  },
]

// --- INDIVIDUAL CARD COMPONENT ---
function ProjectCard({ project, index }) {
  // Mouse tracking logic
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      className="group relative border border-slate-800 bg-slate-900/50 overflow-hidden rounded-2xl"
    >
      {/* 1. HOVER SPOTLIGHT EFFECT (The "Glow") */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(14, 165, 233, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* 2. BORDER HIGHLIGHT ON HOVER */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(56, 189, 248, 0.3),
              transparent 80%
            )
          `,
        }}
        // Mask to only show the border
        aria-hidden="true"
        className="z-10 absolute inset-0 rounded-2xl"
      />

      {/* CONTENT */}
      <div className="relative h-full flex flex-col p-6 z-20">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-mono uppercase tracking-wider">
            <Calendar className="w-3 h-3" />
            <span>{project.year}</span>
          </div>
          
          {/* Animated Arrow */}
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-slate-800 bg-slate-950 group-hover:bg-slate-800 transition-colors">
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-400 transition-colors group-hover:rotate-45 transform duration-300" />
          </div>
        </div>

        {/* Title & Desc */}
        <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-sky-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Impact Metric */}
        <div className="mb-4 pt-4 border-t border-slate-800/50">
          <span className={`text-sm font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
            {project.impact}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-slate-300 bg-slate-800/50 rounded border border-slate-700/50"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// --- MAIN SECTION ---
export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 bg-[#020617] overflow-hidden">
      
      {/* Background Decorator (Subtle Grid) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[2px] bg-sky-500 rounded-full" />
              <span className="text-sky-500 font-mono text-sm tracking-widest uppercase">
                Case Studies
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Selected <span className="text-slate-500">Works</span>
            </h2>
          </div>
          
          <p className="text-slate-400 max-w-md text-sm md:text-base leading-relaxed">
            A collection of data-driven solutions where analytics meets business strategy to deliver measurable impact.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
        
        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-20 text-center"
        >
          <button className="inline-flex items-center gap-2 text-slate-500 hover:text-sky-400 transition-colors text-sm uppercase tracking-widest group">
            <Layers className="w-4 h-4" />
            View Full Archive
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </button>
        </motion.div>

      </div>
    </section>
  )
}
