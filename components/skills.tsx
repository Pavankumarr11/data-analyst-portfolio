"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const skillCategories = [
  {
    category: "Programming & Analysis",
    skills: ["Python", "R", "SQL", "JavaScript", "Pandas", "NumPy", "SciPy"],
  },
  {
    category: "Visualization & BI",
    skills: ["Tableau", "Power BI", "Plotly", "Matplotlib", "Seaborn", "D3.js"],
  },
  {
    category: "Machine Learning",
    skills: ["scikit-learn", "XGBoost", "TensorFlow", "Regression", "Classification", "Clustering"],
  },
  {
    category: "Data Engineering",
    skills: ["PostgreSQL", "MySQL", "Azure", "AWS", "Airflow", "Spark", "ETL"],
  },
  {
    category: "Business Intelligence",
    skills: ["Statistical Analysis", "A/B Testing", "Forecasting", "Market Research", "KPI Development"],
  },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="px-6 py-24 md:py-32 bg-muted/30" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-12">Skills & Expertise</h2>

          <div className="space-y-8">
            {skillCategories.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h3 className="text-sm text-muted-foreground mb-4">{item.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {item.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1 + skillIndex * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="px-4 py-2 bg-card border border-border text-sm text-foreground rounded-md"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
