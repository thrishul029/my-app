"use client"

import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"

interface StatsCardProps {
  icon: LucideIcon
  label: string
  value: number
  suffix?: string
  delay?: number
  accentColor?: string
}

export function StatsCard({ 
  icon: Icon, 
  label, 
  value, 
  suffix = "", 
  delay = 0,
  accentColor = "oklch(0.75 0.18 85)"
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 p-5"
    >
      {/* Subtle gradient */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          background: `radial-gradient(circle at top right, ${accentColor.replace(")", " / 0.1)")}, transparent 60%)`
        }}
      />
      
      <div className="relative">
        {/* Icon with glow */}
        <div className="relative w-10 h-10 mb-4">
          <div 
            className="absolute inset-0 rounded-xl opacity-20"
            style={{ backgroundColor: accentColor }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon 
              className="w-5 h-5" 
              style={{ color: accentColor }}
              strokeWidth={2}
            />
          </div>
          {/* Icon glow */}
          <div 
            className="absolute inset-0 rounded-xl opacity-30 blur-lg"
            style={{ backgroundColor: accentColor }}
          />
        </div>
        
        {/* Label */}
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{label}</p>
        
        {/* Value */}
        <div className="flex items-baseline gap-1.5">
          <motion.span 
            className="text-3xl font-light tracking-tight text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2, duration: 0.5 }}
          >
            {value}
          </motion.span>
          {suffix && (
            <span className="text-sm text-muted-foreground">{suffix}</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
