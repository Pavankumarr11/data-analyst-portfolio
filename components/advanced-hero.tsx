"use client"

import { useState, useEffect, useRef } from "react"
import { 
  motion, 
  useSpring, 
  useTransform, 
  useMotionValue, 
  useMotionTemplate, 
  AnimatePresence, 
  useScroll, 
  useVelocity 
} from "framer-motion"
import { Cpu, Network, Lock, Activity } from "lucide-react"
import Image from "next/image"

/* -------------------------------------------------------------------------- */
/* CORE PHYSICS ENGINE (CONSTANTS)                                            */
/* -------------------------------------------------------------------------- */
const PHYSICS = {
  HEAVY: { type: "spring", stiffness: 40, damping: 20, mass: 1.5 },
  SNAP: { type: "spring", stiffness: 300, damping: 30 },
  FLOAT: { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
  DAMPED: { type: "spring", stiffness: 200, damping: 40, mass: 1 },
}

/* -------------------------------------------------------------------------- */
/* UTILITY: TEXT DECRYPTION SYSTEM                                            */
/* -------------------------------------------------------------------------- */
const DecryptText = ({ text, className, startDelay = 0 }: { text: string, className?: string, startDelay?: number }) => {
  const [display, setDisplay] = useState("")
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&"

  useEffect(() => {
    let timeout: NodeJS.Timeout
    let iteration = 0

    const runDecryption = () => {
      timeout = setTimeout(() => {
        setDisplay((prev) =>
          text
            .split("")
            .map((letter, index) => {
              if (index < iteration) return text[index]
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join(""),
        )

        if (iteration < text.length) {
          iteration += 1 / 3 
          runDecryption()
        }
      }, 30)
    }

    const startTimeout = setTimeout(runDecryption, startDelay * 1000)
    return () => {
      clearTimeout(timeout)
      clearTimeout(startTimeout)
    }
  }, [text, startDelay])

  return <span className={className}>{display}</span>
}

/* -------------------------------------------------------------------------- */
/* COMPONENT: COGNITIVE SCROLL SIGNAL (DEPTH GAUGE)                           */
/* -------------------------------------------------------------------------- */
const ScrollSignal = () => {
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 200 })
  const velocityAbs = useTransform(smoothVelocity, (latest) => Math.abs(latest))
  const height = useTransform(velocityAbs, [0, 2000], [32, 120]) 
  const opacity = useTransform(velocityAbs, [0, 1000], [0.5, 0.2]) 

  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-40 pb-12 pointer-events-none">
      <motion.div
        className="relative w-[1px] bg-sky-500 origin-top"
        style={{ height, opacity }}
      >
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={PHYSICS.FLOAT}
          className="absolute inset-0 bg-sky-400"
        />
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950" 
          style={{ maskImage: "linear-gradient(to bottom, black, transparent)" }}
        />
      </motion.div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* COMPONENT: ACTION LAYER - PROJECT TRIGGER (PRIMARY)                        */
/* -------------------------------------------------------------------------- */
const ProjectTrigger = () => {
  const ref = useRef<HTMLButtonElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [hovered, setHovered] = useState(false)

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) * 0.15) 
    y.set((e.clientY - centerY) * 0.15)
  }

  const handleClick = () => {
    const projectsSection = document.getElementById('projects')
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        x.set(0)
        y.set(0)
      }}
      onClick={handleClick}
      style={{ x: useSpring(x, PHYSICS.HEAVY), y: useSpring(y, PHYSICS.HEAVY) }}
      whileTap={{ scale: 0.98, transition: PHYSICS.DAMPED }}
      className="relative px-8 py-4 min-w-[200px] overflow-hidden rounded-sm group border border-sky-900/30 bg-slate-900/50 backdrop-blur-sm"
    >
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-[length:200%_100%]"
        animate={{ 
          backgroundPosition: hovered ? ["0% 50%", "100% 50%"] : ["0% 50%", "20% 50%"] 
        }}
        transition={{ 
          duration: hovered ? 1.5 : 8, 
          repeat: Infinity, 
          ease: hovered ? "easeInOut" : "linear",
          repeatType: "reverse"
        }}
      />
      <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(14,165,233,0.1)] opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="relative z-10 flex items-center justify-center gap-3 text-xs tracking-[0.2em] font-bold text-sky-100/80 group-hover:text-white transition-colors duration-300">
        VIEW PROJECTS
      </span>
    </motion.button>
  )
}

/* -------------------------------------------------------------------------- */
/* COMPONENT: ACTION LAYER - IDENTITY EXPORT (SECONDARY)                      */
/* -------------------------------------------------------------------------- */
const IdentityExport = () => {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) * 0.15) 
    y.set((e.clientY - centerY) * 0.15)
  }

  return (
    <motion.a
      href="https://drive.google.com/file/d/1ZIQ0yrlbQMVw8jQ22mq5G3bfjiCx1X6_/view?usp=drive_link"
      target="_blank"
      rel="noopener noreferrer"
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      style={{ x: useSpring(x, PHYSICS.HEAVY), y: useSpring(y, PHYSICS.HEAVY) }}
      whileTap={{ scale: 0.98, transition: PHYSICS.DAMPED }}
      className="relative px-8 py-4 min-w-[200px] overflow-hidden rounded-sm group border border-sky-900/20 bg-slate-900/30 backdrop-blur-sm cursor-pointer inline-block text-center"
    >
      <div className="absolute inset-0 bg-slate-900/50" />
      <motion.div 
        initial={{ top: "-100%" }}
        whileHover={{ top: "200%" }}
        transition={{ duration: 1.2, ease: "circIn" }}
        className="absolute left-0 right-0 h-[40%] bg-gradient-to-b from-transparent via-sky-500/10 to-transparent blur-sm z-0"
      />
      <span className="relative z-10 text-xs tracking-[0.2em] font-bold text-sky-400/60 group-hover:text-sky-300 transition-colors duration-300">
        DOWNLOAD RESUME
      </span>
    </motion.a>
  )
}

/* -------------------------------------------------------------------------- */
/* COMPONENT: THE NEURAL BOOT SEQUENCE                                        */
/* -------------------------------------------------------------------------- */
const BootSequence = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0)
  const steps = [
    "INITIALIZING KERNEL...",
    "ESTABLISHING NEURAL LINK...",
    "BYPASSING SECURITY PROTOCOLS...",
    "SYSTEM OPTIMAL.",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((s) => {
        if (s >= steps.length - 1) {
          clearInterval(interval)
          setTimeout(onComplete, 600)
          return s
        }
        return s + 1
      })
    }, 600)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      transition={{ duration: 0.8, ease: "circIn" }}
      className="fixed inset-0 z-50 bg-slate-950 flex items-center justify-center font-mono text-xs md:text-sm text-sky-500/80"
    >
      <div className="w-64 space-y-2">
        {steps.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: step >= i ? 1 : 0, x: step >= i ? 0 : -10 }}
            className="flex items-center gap-2"
          >
            <span className="opacity-50">{`>0${i + 1}`}</span>
            <span className={step === i ? "text-sky-300" : "opacity-40"}>{msg}</span>
          </motion.div>
        ))}
        <motion.div
          className="h-0.5 bg-sky-500 mt-4"
          initial={{ width: 0 }}
          animate={{ width: `${(step / (steps.length - 1)) * 100}%` }}
        />
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/* MAIN ASSEMBLY: COGNITIVE ENTRY PORTAL                                      */
/* -------------------------------------------------------------------------- */
export function AdvancedHero() {
  const [booted, setBooted] = useState(false)
  const containerRef = useRef<HTMLElement>(null)

  // Intelligence Field Input
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Ghost Layer Lag (The "Delay" between thought and reality)
  const lagX = useSpring(mouseX, { stiffness: 50, damping: 40 })
  const lagY = useSpring(mouseY, { stiffness: 50, damping: 40 })

  const handleMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e
    const { width, height } = containerRef.current?.getBoundingClientRect() || { width: 0, height: 0 }
    mouseX.set((clientX / width - 0.5) * 2)
    mouseY.set((clientY / height - 0.5) * 2)
  }

  // Dynamic Background Light (Matched to slate-950 base)
  const bgGradient = useMotionTemplate`
    radial-gradient(
      800px circle at 50% 50%,
      rgba(56, 189, 248, 0.05),
      transparent 80%
    )
  `

  const lagXTransformed = useTransform(lagX, (v) => v * -30)
  const lagYTransformed = useTransform(lagY, (v) => v * -30)
  const rotateXTransformed = useTransform(lagY, (v) => v * 10)
  const rotateYTransformed = useTransform(lagX, (v) => v * -10)
  const rotateXTransformedMain = useTransform(mouseY, (v) => v * -5)
  const rotateYTransformedMain = useTransform(mouseX, (v) => v * 5)

  // Opacity fade on scroll to transition cleanly
  const { scrollY } = useScroll()
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.95])

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMove}
      className="relative min-h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-sky-500/30"
    >
      <AnimatePresence>{!booted && <BootSequence onComplete={() => setBooted(true)} />}</AnimatePresence>

      {/* --- LAYER 3: ADAPTIVE INTELLIGENCE FIELD --- */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ background: bgGradient }} />
      <div className="absolute inset-0 z-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Grid Lines that stabilize after boot */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: booted ? 0.1 : 0 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-sky-500" />
        <div className="absolute top-3/4 left-0 w-full h-[1px] bg-sky-500" />
        <div className="absolute left-1/4 top-0 w-[1px] h-full bg-sky-500" />
        <div className="absolute left-3/4 top-0 w-[1px] h-full bg-sky-500" />
      </motion.div>

      {/* --- MAIN INTERFACE --- */}
      {booted && (
        <motion.div 
          style={{ opacity: contentOpacity, scale: heroScale }}
          className="relative z-10 container mx-auto px-6 h-screen flex flex-col justify-center"
        >
          <div className="grid lg:grid-cols-12 gap-20 items-center">
            {/* --- LEFT: THE ALGORITHM --- */}
            <div className="lg:col-span-7 space-y-12">
              {/* System Header */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-4 text-xs font-mono text-slate-500"
              >
                <div className="flex gap-1">
                  <span className="w-1 h-1 bg-sky-500 rounded-full" />
                  <span className="w-1 h-1 bg-sky-500/50 rounded-full" />
                  <span className="w-1 h-1 bg-sky-500/20 rounded-full" />
                </div>
                <span>ID: GUNTOJU-SYS-V1</span>
              </motion.div>

              {/* Identity Block */}
              <div className="space-y-4">
                <div>
                  <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500 leading-tight">
                    <DecryptText text="PAVANKUMAR" startDelay={0.5} />
                  </h1>
                  <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-sky-400 to-indigo-600 opacity-90 leading-tight">
                    <DecryptText text="GUNTOJU" startDelay={1.2} />
                  </h1>
                </div>
                
                {/* Identity Anchor - The Missing Signal */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.2, duration: 0.8 }}
                  className="flex items-center gap-3 text-xs md:text-sm font-mono tracking-widest text-sky-500/70"
                >
                  <span className="w-4 h-[1px] bg-sky-500/50" />
                  DATA ANALYST • DECISION INTELLIGENCE
                </motion.div>
              </div>

              {/* Cognitive Statement */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2, ...PHYSICS.HEAVY }}
                className="pl-6 border-l-2 border-slate-800 max-w-xl"
              >
                <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed">
                  I transform complex data into clear <span className="text-white font-normal">business decisions </span>
                  using analytics, dashboards, and AI-assisted insights.
                </p>
              </motion.div>

              {/* COMMITMENT LAYER (Actions) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                className="flex flex-wrap gap-6 pt-4 items-center"
              >
                <ProjectTrigger />
                <IdentityExport />
              </motion.div>
            </div>

            {/* --- RIGHT: THE SENSOR NODE (AVATAR) --- */}
            <div className="lg:col-span-5 relative perspective-1000 group">
              <motion.div
                style={{
                  x: lagXTransformed,
                  y: lagYTransformed,
                  rotateX: rotateXTransformed,
                  rotateY: rotateYTransformed,
                }}
                className="absolute inset-0 bg-sky-500/10 rounded-sm blur-3xl z-0 opacity-50"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ delay: 1.5, ...PHYSICS.HEAVY }}
                style={{
                  rotateX: rotateXTransformedMain,
                  rotateY: rotateYTransformedMain,
                }}
                className="relative w-full aspect-square max-w-md mx-auto"
              >
                {/* Technical Frame */}
                <div className="absolute -inset-4 border border-white/5 z-0" />
                <div className="absolute -inset-4 border-t border-l border-white/20 w-8 h-8 z-10" />
                <div className="absolute -inset-4 border-b border-r border-white/20 w-8 h-8 bottom-0 right-0 top-auto left-auto z-10" />

                {/* The Image */}
                <div className="relative h-full w-full bg-slate-950 overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-700">
                  <Image
                    src="/images/design-mode/WhatsApp_Image_2025-05-05_at_09.06.27_8493f4bb-Photoroom_ecorl1.png"
                    alt="System Node"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] pointer-events-none" />
                  <div className="absolute inset-0 bg-sky-500/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-100" />
                </div>

                {/* Metrics Overlay */}
                <motion.div
                  className="absolute -right-12 top-10 flex flex-col gap-4 text-[10px] font-mono text-sky-500/60"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3 }}
                >
                  <div className="flex items-center gap-2">
                    <Activity size={12} /> <DecryptText text="LIVE_FEED" startDelay={3} />
                  </div>
                  <div className="flex items-center gap-2">
                    <Cpu size={12} /> <DecryptText text="COGNITION: 98%" startDelay={3.5} />
                  </div>
                  <div className="flex items-center gap-2">
                    <Network size={12} /> <DecryptText text="NODES: 1,024" startDelay={4} />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Bar: System Status & Cognitive Signal */}
          <div className="absolute bottom-10 left-6 right-6 border-t border-white/10 pt-4">
            <AnimatePresence>
               <ScrollSignal />
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.5 }}
              className="flex justify-between items-end"
            >
              <div className="flex gap-8 text-xs text-slate-600 font-mono">
                <span>LATENCY: 14ms</span>
                <span>REGION: IND-SOUTH-1</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 font-mono">
                <Lock size={12} />
                <span>ENCRYPTED CONNECTION</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </section>
  )
}