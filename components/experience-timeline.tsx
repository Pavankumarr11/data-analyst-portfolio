"use client"

import { motion } from "framer-motion"
import { GraduationCap, Database, LineChart, Cpu } from "lucide-react"

/* ---------------- EDUCATION-FOCUSED DATA ---------------- */

const timelineData = [
  {
    year: "2021",
    title: "Foundations of Data & Computing",
    role: "Learning Phase",
    description:
      "This phase focused on building strong academic fundamentals in data handling and logical thinking. I concentrated on understanding how data is structured, queried, and validated rather than memorizing tools.",
    tech: "SQL Basics • Excel Fundamentals • Statistics",
    icon: GraduationCap,
  },
  {
    year: "2022",
    title: "Hands-on Data Handling",
    role: "Practice Phase",
    description:
      "I moved from theory to practice by working with real-world datasets. This phase taught me the importance of data cleaning, handling missing values, and preparing datasets suitable for analysis.",
    tech: "Python (Pandas) • Data Cleaning • EDA",
    icon: Database,
  },
  {
    year: "2023",
    title: "Analytical Thinking & Visualization",
    role: "Application Phase",
    description:
      "My learning expanded into analytical storytelling. I focused on selecting the right metrics, designing meaningful dashboards, and interpreting trends to answer practical business and academic questions.",
    tech: "Power BI • DAX Basics • KPI Interpretation",
    icon: LineChart,
  },
  {
    year: "2024 – Present",
    title: "Advanced Analytics & AI-Assisted Learning",
    role: "Growth Phase",
    description:
      "Currently, I integrate AI tools into my learning workflow to accelerate coding, documentation, and experimentation. This allows me to focus more on analytical reasoning, model interpretation, and continuous skill development.",
    tech: "AI Tools • Automated Analysis • Reporting",
    icon: Cpu,
  },
]

/* ---------------- MOTION CONFIG ---------------- */

const curve = [0.25, 0.1, 0.25, 1.0]

const cardVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: curve },
  },
}

/* ---------------- TIMELINE ITEM ---------------- */

const TimelineItem = ({ data, isLast }) => {
  return (
    <div className="relative pl-12 md:pl-24 py-2">
      {!isLast && (
        <div className="absolute left-[27px] md:left-[43px] top-[60px] bottom-[-20px] w-px bg-slate-800" />
      )}

      <div className="absolute left-3 md:left-7 top-6 z-10">
        <div className="flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-slate-950 border border-slate-700">
          <data.icon className="w-4 h-4 text-slate-400" />
        </div>
      </div>

      <div className="absolute left-[40px] md:left-[55px] top-[42px] w-8 md:w-16 h-px bg-slate-800" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={cardVariants}
        className="relative bg-slate-900/40 border border-slate-800/60 rounded-xl p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-xs font-mono text-sky-500 uppercase block mb-1">
              {data.year}
            </span>
            <h3 className="text-xl font-semibold text-slate-100">
              {data.title}
            </h3>
          </div>
          <div className="px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 text-xs text-slate-400">
            {data.role}
          </div>
        </div>

        <p className="text-slate-400 text-base leading-relaxed mb-6">
          {data.description}
        </p>

        <div className="pt-4 border-t border-slate-800/50 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-sky-500/70" />
          <span className="text-xs text-slate-400">
            {data.tech}
          </span>
        </div>
      </motion.div>
    </div>
  )
}

/* ---------------- MAIN COMPONENT ---------------- */

export function ExperienceTimeline() {
  return (
    <section className="relative py-32 px-6 bg-slate-950 overflow-hidden">
      <div className="max-w-4xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: curve }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Academic & Analytical Learning Journey
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            This timeline highlights my structured learning path — from academic foundations 
            to applied analytics — with a strong emphasis on understanding concepts, 
            practicing with real data, and continuous skill improvement.
          </p>
        </motion.div>

        <div className="relative space-y-8">
          <div className="absolute left-[27px] md:left-[43px] top-4 bottom-4 w-px bg-slate-800/50" />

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
