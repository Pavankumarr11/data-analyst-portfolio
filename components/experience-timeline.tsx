"use client"

import React, { useRef } from "react"
import { motion, useInView, Variants } from "framer-motion"
import { GraduationCap, Database, LineChart, Cpu, ArrowDown } from "lucide-react"

/* ---------------- DATA: THE COGNITIVE EVOLUTION ---------------- */

const timelineData = [
  {
    year: "2021",
    title: "Foundations of Logic & Structure",
    role: "The 'Why' Phase",
    description: "Before touching complex tools, I focused on the first principles of data: structure, relational logic, and statistical validity.",
    tech: "SQL Basics • Excel Logic • Statistical Concepts",
    icon: GraduationCap,
    learnings: [
      "Data quality determines analysis quality—garbage in, garbage out.",
      "Understanding table relationships matters more than memorizing syntax.",
      "A simple, correct answer beats a complex, uncertain one."
    ]
  },
  {
    year: "2022",
    title: "Applied Data Handling",
    role: "The 'How' Phase",
    description: "Moving from theory to messy reality. I learned to wrestle with incomplete datasets, outliers, and the practical friction of cleaning data.",
    tech: "Python (Pandas) • Data Wrangling • EDA",
    icon: Database,
    learnings: [
      "80% of the work is cleaning; the model is just the victory lap.",
      "Missing values are information, not just errors.",
      "Automating repetitive cleaning tasks is a superpower."
    ]
  },
  {
    year: "2023",
    title: "Communication & Visualization",
    role: "The 'So What' Phase",
    description: "Learning that data is useless if it doesn't drive a decision. I shifted focus to storytelling, metric selection, and stakeholder empathy.",
    tech: "Power BI • DAX • Dashboard Design",
    icon: LineChart,
    learnings: [
      "A dashboard is a tool for answering questions, not showing off charts.",
      "Context (benchmarks, goals) is what turns a number into an insight.",
      "If the stakeholder can't act on it, it shouldn't be on the screen."
    ]
  },
  {
    year: "2024 – Present",
    title: "Advanced Analytics & Efficiency",
    role: "The 'Scale' Phase",
    description: "Now focused on speed and depth. Integrating AI to accelerate the 'boring' parts so I can spend more time on strategic interpretation.",
    tech: "AI Workflows • Automated Reporting • Strategic Analysis",
    icon: Cpu,
    learnings: [
      "AI isn't a replacement; it's a force multiplier for curiosity.",
      "Speed of iteration is the biggest predictor of analytical success.",
      "The best analysts are the ones who ask the best business questions."
    ]
  },
]

/* ---------------- MOTION PHYSICS ---------------- */

const EASE_REFLECTIVE = [0.25, 0.1, 0.25, 1.0] // Calm, deliberate

const cardVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: EASE_REFLECTIVE, when: "beforeChildren" }, // Ensure card settles before notes appear
  },
}

const learningVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}

/* ---------------- COMPONENT: LEARNING POINT ---------------- */

const LearningPoint = ({ text, index }: { text: string, index: number }) => (
  <motion.div 
    variants={learningVariants}
    custom={index}
    className="flex items-start gap-3 group"
  >
    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-sky-500 transition-colors" />
    <p className="text-sm text-slate-400 font-medium leading-relaxed group-hover:text-slate-300 transition-colors">
      {text}
    </p>
  </motion.div>
)

/* ---------------- COMPONENT: TIMELINE ITEM ---------------- */

const TimelineItem = ({ data, isLast }: { data: typeof timelineData[0], isLast: boolean }) => {
  return (
    <div className="relative pl-8 md:pl-24 py-4 group/item">
      
      {/* Connector Line */}
      {!isLast && (
        <div className="absolute left-[19px] md:left-[43px] top-[60px] bottom-[-40px] w-px bg-slate-800 group-hover/item:bg-slate-700 transition-colors duration-500" />
      )}

      {/* Timeline Node Icon */}
      <div className="absolute left-0 md:left-7 top-6 z-10">
        <div className="flex items-center justify-center w-10 h-10 md:w-9 md:h-9 rounded-full bg-slate-950 border border-slate-700 group-hover/item:border-sky-500/50 group-hover/item:shadow-[0_0_15px_rgba(14,165,233,0.15)] transition-all duration-500">
          <data.icon className="w-5 h-5 md:w-4 md:h-4 text-slate-400 group-hover/item:text-sky-400 transition-colors" />
        </div>
      </div>

      {/* Horizontal Connector */}
      <div className="hidden md:block absolute left-[55px] top-[42px] w-12 h-px bg-slate-800" />

      {/* The Content Card */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={cardVariants}
        className="relative bg-slate-900/40 border border-slate-800/60 rounded-xl p-6 md:p-8 hover:border-slate-700/80 transition-colors duration-500"
      >
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-800/50 pb-6">
          <div>
            <span className="text-xs font-mono text-sky-500 uppercase tracking-widest mb-2 block">
              {data.year}
            </span>
            <h3 className="text-xl font-bold text-slate-100 tracking-tight">
              {data.title}
            </h3>
            <span className="inline-block mt-2 px-3 py-1 rounded text-[11px] font-medium bg-slate-800/50 text-slate-400 border border-slate-700/50">
              {data.role}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Column 1: Context & Tools */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Focus Area</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                {data.description}
              </p>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Tech Stack</h4>
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-sky-500/50 rounded-full" />
                <span className="text-xs font-mono text-slate-300">
                  {data.tech}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: The Insight Layer (New) */}
          <div className="bg-slate-950/30 rounded-lg p-5 border border-slate-800/30">
            <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Key Mental Shifts
            </h4>
            
            <motion.div 
              className="space-y-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.15, delayChildren: 0.4 }} // Staggered reveal
            >
              {data.learnings.map((learning, idx) => (
                <LearningPoint key={idx} text={learning} index={idx} />
              ))}
            </motion.div>
          </div>

        </div>
      </motion.div>
    </div>
  )
}

/* ---------------- MAIN COMPONENT ---------------- */

export function ExperienceTimeline() {
  return (
    <section className="relative py-32 px-6 bg-slate-950 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-slate-800 to-transparent opacity-30" />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* SECTION HEADER: NARRATIVE AUTHORITY */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE_REFLECTIVE }}
          className="mb-24 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Evolution of Analytical Thought
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
            My journey hasn't just been about learning tools—it’s been about refining judgment. 
            Here is how I moved from understanding data structure to driving business strategy.
          </p>
        </motion.div>

        {/* TIMELINE TRACK */}
        <div className="relative space-y-8">
          <div className="absolute left-[19px] md:left-[43px] top-4 bottom-4 w-px bg-slate-800/30" />

          {timelineData.map((item, index) => (
            <TimelineItem
              key={item.year}
              data={item}
              isLast={index === timelineData.length - 1}
            />
          ))}
        </div>

      </div>
    </section>
  )
}