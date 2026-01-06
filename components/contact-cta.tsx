"use client"

import { motion } from "framer-motion"
import { Mail, Linkedin, Github, FileText, ArrowRight } from "lucide-react"

const confidentCurve = [0.25, 0.1, 0.25, 1.0]

export function ContactCTA() {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-slate-950">
      {/* Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[400px] bg-sky-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: confidentCurve }}
        >
          {/* Section Header */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Let's Build Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">Data-Driven</span>
          </h2>

          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you need strategic analytics, dashboard development, or AI-powered insights, I'm here to turn data
            into decisions.
          </p>

          {/* Primary CTA Button */}
          <motion.a
            href="mailto:your.email@example.com"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-sky-500 hover:bg-sky-400 text-white font-medium rounded-lg transition-all duration-300 shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 mb-12"
          >
            <Mail className="w-5 h-5" />
            Get In Touch
            <ArrowRight className="w-4 h-4" />
          </motion.a>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 pt-8 border-t border-slate-800">
            <motion.a
              href="https://www.linkedin.com/in/pavankumar-guntoju/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-sky-500/50 group-hover:bg-slate-800 transition-all duration-300">
                <Linkedin className="w-5 h-5 text-slate-400 group-hover:text-sky-400" />
              </div>
              <span className="text-xs text-slate-500 group-hover:text-slate-300">LinkedIn</span>
            </motion.a>

            <motion.a
              href="https://github.com/Pavankumarr11"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-sky-500/50 group-hover:bg-slate-800 transition-all duration-300">
                <Github className="w-5 h-5 text-slate-400 group-hover:text-sky-400" />
              </div>
              <span className="text-xs text-slate-500 group-hover:text-slate-300">GitHub</span>
            </motion.a>

            <motion.a
              href="https://drive.google.com/file/d/1ZIQ0yrlbQMVw8jQ22mq5G3bfjiCx1X6_/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-sky-500/50 group-hover:bg-slate-800 transition-all duration-300">
                <FileText className="w-5 h-5 text-slate-400 group-hover:text-sky-400" />
              </div>
              <span className="text-xs text-slate-500 group-hover:text-slate-300">Resume</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
