"use client"

import React, { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Mail, Linkedin, Github, FileText, ArrowRight, MessageSquare, BarChart2, Lightbulb } from "lucide-react"

// --- PHYSICS ---
const EASE_CONFIDENT = [0.22, 1, 0.36, 1] // Smooth, authoritative ease

// --- DATA ---
const engagementTypes = [
  {
    icon: BarChart2,
    label: "Analytics Strategy",
    desc: "Defining metrics that matter."
  },
  {
    icon: Lightbulb,
    label: "Decision Intelligence",
    desc: "Moving from dashboard to decision."
  },
  {
    icon: MessageSquare,
    label: "Thought Partnership",
    desc: "Discussing data culture & growth."
  }
]

// --- SOCIAL LINKS ---
const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    context: "Professional Journey",
    href: "https://www.linkedin.com/in/pavankumar-guntoju/"
  },
  {
    icon: Github,
    label: "GitHub",
    context: "Code & Projects",
    href: "https://github.com/Pavankumarr11"
  },
  {
    icon: FileText,
    label: "Resume",
    context: "Structured Experience",
    href: "https://drive.google.com/file/d/1ZIQ0yrlbQMVw8jQ22mq5G3bfjiCx1X6_/view?usp=drive_link"
  }
]

// --- COMPONENT: SOCIAL BUTTON ---
const SocialButton = ({ data }: { data: typeof socialLinks[0] }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.a
      href={data.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex flex-col items-center group cursor-pointer"
    >
      {/* Icon Circle */}
      <motion.div
        animate={{ 
          y: isHovered ? -4 : 0,
          borderColor: isHovered ? "rgba(56, 189, 248, 0.5)" : "rgba(30, 41, 59, 1)",
          backgroundColor: isHovered ? "rgba(15, 23, 42, 1)" : "rgba(2, 6, 23, 1)"
        }}
        className="w-14 h-14 rounded-full border border-slate-800 flex items-center justify-center transition-colors duration-300 z-10"
      >
        <data.icon className={`w-5 h-5 transition-colors duration-300 ${isHovered ? "text-sky-400" : "text-slate-400"}`} />
      </motion.div>

      {/* Label */}
      <span className="mt-3 text-xs font-medium text-slate-500 group-hover:text-slate-300 transition-colors">
        {data.label}
      </span>

      {/* Context Tooltip (Fades in) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 20 : 10 }}
        className="absolute top-full mt-2 px-3 py-1.5 bg-slate-800 rounded text-[10px] text-slate-300 whitespace-nowrap border border-slate-700 pointer-events-none"
      >
        {data.context}
      </motion.div>
    </motion.a>
  )
}

// --- MAIN COMPONENT ---
export function ContactCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-40 px-6 overflow-hidden bg-slate-950 border-t border-slate-900">
      
      {/* 1. AMBIENT FIELD (Subtle Movement) */}
      <motion.div 
        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-900/10 blur-[120px] rounded-full pointer-events-none" 
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        
        {/* 2. HEADLINE: AUTHORITY */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE_CONFIDENT }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Ready to Turn Ambiguity <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 via-sky-200 to-slate-400 animate-gradient">
              Into Action?
            </span>
          </h2>
          
          <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            I don't just build dashboards—I help teams solve complex business problems with clarity, logic, and precision.
          </p>
        </motion.div>

        {/* 3. ENGAGEMENT CONTEXT (Why Reach Out?) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-3xl mx-auto"
        >
          {engagementTypes.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center p-4 rounded-xl border border-slate-800/50 bg-slate-900/20 backdrop-blur-sm">
              <item.icon className="w-5 h-5 text-sky-500 mb-3 opacity-80" />
              <h4 className="text-sm font-semibold text-slate-200 mb-1">{item.label}</h4>
              <p className="text-xs text-slate-500">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* 4. PRIMARY ACTION (Conversation) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8, ease: EASE_CONFIDENT }}
          className="flex flex-col items-center gap-6"
        >
          <motion.a
            href="mailto:pavankumarguntoju11@gmail.com"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-slate-100 hover:bg-white text-slate-900 font-semibold rounded-full transition-all duration-300 shadow-[0_0_40px_-10px_rgba(255,255,255,0.2)]"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 text-slate-600 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          {/* Secondary Action (Low Pressure) */}
          <a 
            href="https://drive.google.com/file/d/1ZIQ0yrlbQMVw8jQ22mq5G3bfjiCx1X6_/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-500 hover:text-sky-400 transition-colors flex items-center gap-2"
          >
            Prefer async? <span className="underline decoration-slate-700 underline-offset-4">Review my credentials</span>
          </a>
        </motion.div>

        {/* 5. SOCIAL SIGNALS */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex justify-center gap-12 mt-20 pt-10 border-t border-slate-900"
        >
          {socialLinks.map((link) => (
            <SocialButton key={link.label} data={link} />
          ))}
        </motion.div>

        {/* 6. FINAL REASSURANCE */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-16 text-[10px] uppercase tracking-widest text-slate-700 font-mono"
        >
          Built for Clarity • Driven by Logic • Proven by Results
        </motion.p>

      </div>
    </section>
  )
}