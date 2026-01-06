"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  AlertCircle,
  Database,
  LineChart,
  Lightbulb,
  Target,
  Check,
} from "lucide-react"

/* ---------------- DATA ---------------- */
const sections = [
  {
    id: "problem",
    icon: AlertCircle,
    title: "Understanding the Problem",
    content:
      "A B2B SaaS product was slowly losing active users. Over six months, monthly engagement dropped by 22%, which directly threatened around $3.5M in yearly revenue. The leadership team knew users were leaving, but they did not know exactly why.",
    color: "text-red-400",
    gradient: "from-red-500/20 to-red-900/5",
    border: "group-hover:border-red-500/30",
  },
  {
    id: "data",
    icon: Database,
    title: "Collecting the Right Data",
    content:
      "To understand user behavior clearly, I worked with multiple data sources. This included feature usage logs, onboarding events, NPS survey responses, and customer support tickets from the past 12 months, covering more than 250,000 user sessions.",
    color: "text-sky-400",
    gradient: "from-sky-500/20 to-sky-900/5",
    border: "group-hover:border-sky-500/30",
  },
  {
    id: "analysis",
    icon: LineChart,
    title: "Breaking Down User Behavior",
    content:
      "I performed cohort analysis to track how different groups of users behaved over time. By comparing active users with churned users and validating patterns statistically, I was able to separate real problems from random fluctuations in usage.",
    color: "text-indigo-400",
    gradient: "from-indigo-500/20 to-indigo-900/5",
    border: "group-hover:border-indigo-500/30",
  },
  {
    id: "insight",
    icon: Lightbulb,
    title: "Key Insight from the Analysis",
    content:
      "The analysis revealed a clear pattern. Around 68% of users who churned never used three core features. Onboarding had a 45% drop-off rate, while long-term users spent almost eight times more time using collaboration features.",
    color: "text-amber-300",
    gradient: "from-amber-400/20 to-amber-900/5",
    border: "group-hover:border-amber-500/30",
  },
  {
    id: "impact",
    icon: Target,
    title: "Business Impact",
    content:
      "Based on these findings, the onboarding experience was redesigned to guide users toward core features early. Within eight weeks, user engagement increased by 41%, churn dropped by 34%, and approximately $2.1M in annual revenue was protected. Customer satisfaction also improved significantly.",
    color: "text-emerald-400",
    gradient: "from-emerald-500/20 to-emerald-900/5",
    border: "group-hover:border-emerald-500/30",
  },
]

/* ---------------- STEP COMPONENT ---------------- */
function CaseStep({ section, index, isLast }) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    amount: 0.3,
    margin: "-100px 0px -100px 0px",
  })

  return (
    <div ref={ref} className="relative pl-12 md:pl-24 py-12">
      <div className="absolute left-[19px] md:left-[43px] top-0 bottom-0 w-px bg-slate-800/50">
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: isInView || !isLast ? "100%" : "0%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="w-px bg-gradient-to-b from-slate-500 to-transparent opacity-50"
        />
      </div>

      <motion.div
        className="absolute left-0 md:left-6 top-12 w-10 h-10 rounded-full bg-[#020617] border border-slate-700 flex items-center justify-center z-10"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0.4 }}
        transition={{ duration: 0.5 }}
      >
        <section.icon className={`w-5 h-5 ${isInView ? section.color : "text-slate-600"}`} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20, filter: "blur(10px)" }}
        animate={
          isInView
            ? { opacity: 1, x: 0, filter: "blur(0px)", scale: 1 }
            : { opacity: 0.3, filter: "blur(2px)", scale: 0.98 }
        }
        transition={{ duration: 0.8 }}
        className={`group relative p-8 rounded-2xl border border-slate-800/60 bg-slate-900/40 ${section.border}`}
      >
        <motion.div
          className={`absolute inset-0 rounded-2xl opacity-0 bg-gradient-to-br ${section.gradient}`}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-xl font-semibold ${isInView ? "text-white" : "text-slate-400"}`}>
              {section.title}
            </h3>
            <span className="text-xs font-mono text-slate-600">
              0{index + 1}
            </span>
          </div>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            {section.content}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

/* ---------------- MAIN ---------------- */
export function CaseStudy() {
  return (
    <section className="relative py-32 px-6 bg-[#020617] overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 pl-12 md:pl-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs uppercase mb-4">
            <Check className="w-3 h-3" /> Case Study
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How Data Helped <br />
            <span className="text-slate-500">Fix a Real Business Problem</span>
          </h2>

          <p className="text-slate-400 text-lg max-w-2xl">
            This case study shows how data analysis was used to understand user
            behavior, identify the real reason behind churn, and guide business
            decisions that led to measurable improvements.
          </p>
        </motion.div>

        <div className="relative">
          {sections.map((section, index) => (
            <CaseStep
              key={section.id}
              section={section}
              index={index}
              isLast={index === sections.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
