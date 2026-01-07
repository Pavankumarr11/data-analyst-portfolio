"use client"

import React, { useRef, useState, useEffect } from "react"
import { 
  motion, 
  useAnimationFrame, 
  useMotionValue, 
  useTransform, 
  useSpring,
  wrap,
  AnimatePresence
} from "framer-motion"
import Image from "next/image"
import { Activity, Lock, Search, BarChart3, ShieldAlert, X, Maximize2 } from "lucide-react"

// --- DATA LAYER ---
const dashboards = [
  {
    id: "churn-01",
    title: "Retention & Churn Signals",
    metric: "RISK LEVEL: HIGH",
    insight: "Detected 14% deviation in loyalty cohorts.",
    details: "Deep analysis of Q3 retention vectors indicates shifting sentiment in enterprise tiers.",
    image: "/dashboards/churn-dashboard.png",
    icon: Activity,
  },
  {
    id: "behav-02",
    title: "Behavioral Patterns",
    metric: "SEGMENT: ENTERPRISE",
    insight: "Long-term usage correlates with API latency.",
    details: "User session replay analysis suggests friction points during high-load API calls.",
    image: "/dashboards/customer-behaviour.png",
    icon: Search,
  },
  {
    id: "claims-03",
    title: "Claims Bottlenecks",
    metric: "EFFICIENCY: 89%",
    insight: "Approval workflow stalled in Q3 bucket.",
    details: "Automated flagging system flagged 240 anomalies in the manual review stage.",
    image: "/dashboards/insurance-claims.png",
    icon: BarChart3,
  },
  {
    id: "fraud-04",
    title: "Fraud Risk Vectors",
    metric: "THREATS: 4 DETECTED",
    insight: "Anomalous delay patterns in region US-EAST.",
    details: "Geospatial mismatch detected between IP origin and claimed operational zones.",
    image: "/dashboards/fraud-insights.png",
    icon: ShieldAlert,
  },
  {
    id: "ops-05",
    title: "Processing Velocity",
    metric: "SPEED: +12% YoY",
    insight: "Operational overhead reduced via automation.",
    details: "Server-side rendering improvements have reduced load times by 400ms avg.",
    image: "/dashboards/processing-efficiency.png",
    icon: Lock,
  },
]

// --- PHYSICS CONFIG ---
const PHYSICS = {
  streamSpeed: 1.2,    // UPGRADE: Faster Medium Velocity
  hoverSpeed: 0.1,     // Slow down slightly on hover but keep moving
  stopSpeed: 0,        
  damping: 0.92,       // Responsive damping
  spring: { type: "spring", stiffness: 400, damping: 25 } 
}

/* -------------------------------------------------------------------------- */
/* COMPONENT: MICRO CONTROL LINE (THE KINETIC SENSOR)                         */
/* -------------------------------------------------------------------------- */
const MicroControlLine = ({ onNudge }: { onNudge: (delta: number) => void }) => {
  const [active, setActive] = useState(false)
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const center = rect.left + rect.width / 2
    const delta = (e.clientX - center) 
    
    // Pass the delta up to the global stream (negative for intuitive drag feeling)
    onNudge(delta * -2.5) 
  }

  return (
    <div 
      className="relative h-12 w-full flex items-center justify-center cursor-ew-resize group/line"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => {
        setActive(false)
        onNudge(0) 
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Interaction Zone (Invisible but wide) */}
      <div className="absolute inset-0 z-10" />

      {/* The Visual Line */}
      <motion.div 
        animate={{ 
          width: active ? "100%" : "30%",
          opacity: active ? 1 : 0.3,
          height: active ? 2 : 1,
        }}
        transition={{ duration: 0.4, ease: "circOut" }}
        className="relative bg-gradient-to-r from-transparent via-sky-500 to-transparent rounded-full overflow-hidden"
      >
        {/* Internal Flow Gradient */}
        <motion.div 
          animate={{ x: active ? ["-100%", "100%"] : "0%" }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent w-1/2"
        />
      </motion.div>
      
      {/* Feedback Dot */}
      {active && (
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-6 bg-sky-500/10 blur-md rounded-full pointer-events-none" />
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* COMPONENT: INTELLIGENCE CARD (STREAM VERSION)                              */
/* -------------------------------------------------------------------------- */
const DashboardCard = ({ 
  item, 
  isHoveredGlobal, 
  onSelect,
  isSelected
}: { 
  item: typeof dashboards[0], 
  isHoveredGlobal: boolean,
  onSelect: () => void,
  isSelected: boolean
}) => {
  const [isHovered, setIsHovered] = useState(false)

  if (isSelected) return <div className="w-[400px] md:w-[600px] aspect-[16/10] shrink-0 opacity-0" />

  return (
    <motion.div
      layoutId={`card-${item.id}`} 
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative shrink-0 w-[400px] md:w-[600px] aspect-[16/10] 
        rounded-md overflow-hidden border transition-all duration-500 ease-out cursor-pointer group
        ${isHovered 
          ? "border-sky-500/60 shadow-[0_0_40px_-10px_rgba(14,165,233,0.2)] z-20" 
          : "border-slate-800/60 bg-slate-900/40 z-10"}
        ${isHoveredGlobal && !isHovered ? "opacity-50 grayscale-[30%]" : "opacity-100 grayscale-0"}
      `}
    >
      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 z-0 bg-[#020617]">
         <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(0deg,transparent_24%,#38bdf8_25%,#38bdf8_26%,transparent_27%,transparent_74%,#38bdf8_75%,#38bdf8_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,#38bdf8_25%,#38bdf8_26%,transparent_27%,transparent_74%,#38bdf8_75%,#38bdf8_76%,transparent_77%,transparent)] bg-[length:30px_30px]" />
      </div>

      {/* IMAGE LAYER */}
      <motion.div 
        className="absolute inset-0 z-10 bottom-0"
        animate={{ scale: isHovered ? 1.03 : 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          className={`object-cover transition-all duration-700 ${isHovered ? "opacity-95 contrast-105" : "opacity-80 grayscale-[20%]"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
      </motion.div>

      {/* INFO HUD */}
      <div className="absolute inset-0 z-30 flex flex-col justify-end p-6 md:p-8 pointer-events-none">
        <motion.div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <item.icon className={`w-4 h-4 ${isHovered ? "text-sky-400" : "text-slate-500"}`} />
              <span className="text-[10px] font-mono tracking-widest text-sky-500 uppercase">
                {item.metric}
              </span>
            </div>
            <h3 className={`text-xl font-medium tracking-tight transition-all duration-300 ${isHovered ? "text-transparent bg-clip-text bg-gradient-to-r from-white to-sky-200" : "text-slate-200"}`}>
              {item.title}
            </h3>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="text-sky-500"
          >
            <Maximize2 size={16} />
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isHovered ? "auto" : 0, opacity: isHovered ? 1 : 0 }}
          className="overflow-hidden"
        >
          <p className="pt-3 text-sm text-slate-400 font-light border-t border-slate-800 mt-3 leading-relaxed">
            <span className="text-sky-500 font-mono mr-2">{`>`}</span>
            {item.insight}
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/* MAIN ASSEMBLY: THE INTELLIGENCE STREAM                                     */
/* -------------------------------------------------------------------------- */
export function DashboardGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  
  // -- PHYSICS ENGINE --
  const baseX = useMotionValue(0)
  const nudgeRaw = useMotionValue(0)
  const nudgeSmoothed = useSpring(nudgeRaw, { stiffness: 400, damping: 30 }) // Responsive control
  const smoothedSpeed = useSpring(PHYSICS.streamSpeed, { damping: 20, stiffness: 100 })

  useEffect(() => {
    setMounted(true)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useAnimationFrame((t, delta) => {
    let targetSpeed = PHYSICS.streamSpeed
    
    if (selectedId) {
      targetSpeed = PHYSICS.stopSpeed
    } else if (isHovered) {
      targetSpeed = PHYSICS.hoverSpeed
    }
    
    smoothedSpeed.set(targetSpeed)

    let moveBy = smoothedSpeed.get() * (delta / 16) 
    baseX.set(baseX.get() - moveBy)
  })

  // Combine Base Movement + User Nudge
  const streamData = [...dashboards, ...dashboards, ...dashboards, ...dashboards]
  const x = useTransform([baseX, nudgeSmoothed], ([b, n]) => {
     return `${wrap(0, -25, (b + n) / 100)}%`
  })

  const selectedItem = dashboards.find(d => d.id === selectedId)

  return (
    <section className="relative py-32 bg-[#020617] overflow-hidden border-y border-slate-900 min-h-[900px] flex flex-col justify-center">
      
      {/* 1. ATMOSPHERE */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <motion.div 
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" 
        />
      </div>

      {/* 2. HEADER */}
      <div className="relative z-10 container mx-auto px-6 mb-16 flex items-end justify-between pointer-events-none">
        <div>
          <AnimatePresence>
            {mounted && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-center gap-2 mb-4"
              >
                 <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
                 <span className="text-[10px] font-mono text-emerald-500/80 tracking-widest uppercase">Live Analytics Mode</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">
            Live Dashboard Stream
          </h2>
          <p className="text-sm font-mono text-slate-500/60 uppercase tracking-wide">
            Monitor live signals, insights, and system behavior.
          </p>
        </div>
      </div>

      {/* 3. STREAM */}
      <div 
        ref={containerRef}
        className="relative w-full z-20"
        onMouseEnter={() => !selectedId && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div 
          className="flex gap-8 pl-8 items-center"
          style={{ x }}
        >
          {streamData.map((item, idx) => (
            <DashboardCard 
              key={`${item.id}-${idx}`} 
              item={item} 
              isHoveredGlobal={isHovered || !!selectedId} 
              onSelect={() => setSelectedId(item.id)}
              isSelected={selectedId === item.id}
            />
          ))}
        </motion.div>
        
        {/* NEW: Horizontal Scroll Sensor Line (Below Cards) */}
        <div className="container mx-auto px-6 mt-12 max-w-xl">
           <MicroControlLine onNudge={(delta) => nudgeRaw.set(delta)} />
        </div>
      </div>

      {/* 4. FOCUS PROJECTION */}
      <AnimatePresence>
        {selectedId && selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-[#020617]/90 backdrop-blur-sm"
            >
               <div className="absolute inset-0 bg-gradient-to-b from-sky-900/10 to-[#020617]" />
            </motion.div>

            <motion.div
              layoutId={`card-${selectedItem.id}`}
              className="relative w-full max-w-6xl aspect-[16/9] bg-[#0b1221] border border-sky-500/30 rounded-md overflow-hidden shadow-[0_0_100px_-20px_rgba(14,165,233,0.2)]"
            >
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedId(null); }}
                className="absolute top-6 right-6 z-50 p-2 bg-slate-900/50 border border-slate-700 rounded-full text-slate-400 hover:text-white hover:bg-sky-500 hover:border-sky-500 transition-all"
              >
                <X size={20} />
              </button>

              <div className="absolute inset-0">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover opacity-100"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-90" />
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="absolute bottom-0 left-0 right-0 p-8 md:p-12"
              >
                <div className="flex items-center gap-3 mb-4">
                  <selectedItem.icon className="text-sky-400 w-5 h-5" />
                  <span className="text-xs font-mono text-sky-400 tracking-[0.2em] uppercase">
                    SYSTEM ANALYSIS MODE
                  </span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  {selectedItem.title}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-12 max-w-4xl">
                  <div>
                    <h4 className="text-xs font-mono text-slate-500 mb-2">PRIMARY SIGNAL</h4>
                    <p className="text-xl text-sky-100 font-light leading-relaxed">
                      {selectedItem.insight}
                    </p>
                  </div>
                  <div className="border-l border-slate-800 pl-8">
                     <h4 className="text-xs font-mono text-slate-500 mb-2">OPERATIONAL DETAIL</h4>
                     <p className="text-sm text-slate-400 leading-relaxed">
                       {selectedItem.details}
                     </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}