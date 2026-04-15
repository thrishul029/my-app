"use client"

import { motion } from "framer-motion"

interface ProgressRingProps {
  progress: number
  currentDay: number
  totalDays: number
}

export function ProgressRing({ progress, currentDay, totalDays }: ProgressRingProps) {
  const size = 260
  const strokeWidth = 6
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="relative flex items-center justify-center">
      {/* Ambient glow behind ring */}
      <div 
        className="absolute w-48 h-48 rounded-full blur-3xl opacity-30"
        style={{
          background: `radial-gradient(circle, oklch(0.75 0.18 85 / 0.5) 0%, transparent 70%)`
        }}
      />
      
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-secondary"
        />
        
        {/* Tick marks */}
        {Array.from({ length: 75 }).map((_, i) => {
          const angle = (i / 75) * 360 - 90
          const x1 = size / 2 + (radius - 12) * Math.cos((angle * Math.PI) / 180)
          const y1 = size / 2 + (radius - 12) * Math.sin((angle * Math.PI) / 180)
          const x2 = size / 2 + (radius - 18) * Math.cos((angle * Math.PI) / 180)
          const y2 = size / 2 + (radius - 18) * Math.sin((angle * Math.PI) / 180)
          const isCompleted = i < currentDay
          
          return (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isCompleted ? "oklch(0.75 0.18 85)" : "var(--border)"}
              strokeWidth={1.5}
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.01, duration: 0.3 }}
            />
          )
        })}
        
        {/* Progress arc with glow */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            filter: "drop-shadow(0 0 8px oklch(0.75 0.18 85 / 0.7))"
          }}
        />
        
        {/* Gradient definition */}
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.85 0.15 90)" />
            <stop offset="100%" stopColor="oklch(0.70 0.20 75)" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <span className="text-muted-foreground text-[10px] font-semibold uppercase tracking-[0.3em] block mb-3">
            Day
          </span>
          <div className="flex items-baseline justify-center">
            <motion.span 
              className="text-8xl font-extralight tracking-tighter text-foreground"
              style={{ fontFeatureSettings: "'tnum' 1" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentDay}
            </motion.span>
          </div>
          <motion.span 
            className="text-sm text-muted-foreground font-light mt-1 block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            of {totalDays}
          </motion.span>
        </motion.div>
      </div>
    </div>
  )
}
