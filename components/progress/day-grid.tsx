"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

interface DayData {
  day: number
  status: "complete" | "partial" | "incomplete" | "current" | "future"
  tasksCompleted: number
  totalTasks: number
}

interface DayGridProps {
  days: DayData[]
  currentDay: number
  onDaySelect?: (day: DayData) => void
  selectedDay?: number | null
}

export function DayGrid({ days, currentDay, onDaySelect, selectedDay }: DayGridProps) {
  return (
    <div className="relative rounded-3xl bg-card/40 backdrop-blur-xl border border-border/50 p-5 overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />
      
      {/* Grid - 15 columns for nice layout */}
      <div className="relative grid grid-cols-[repeat(15,1fr)] gap-1.5">
        {days.map((dayData, index) => (
          <DayCell 
            key={dayData.day} 
            data={dayData} 
            index={index}
            isCurrent={dayData.day === currentDay}
            isSelected={dayData.day === selectedDay}
            onSelect={() => onDaySelect?.(dayData)}
          />
        ))}
      </div>
      
      {/* Week labels at the bottom */}
      <div className="flex justify-between mt-4 px-1">
        {[1, 2, 3, 4, 5].map((week) => (
          <span key={week} className="text-[10px] text-muted-foreground/60">
            W{week}
          </span>
        ))}
      </div>
    </div>
  )
}

function DayCell({ 
  data, 
  index, 
  isCurrent, 
  isSelected, 
  onSelect 
}: { 
  data: DayData
  index: number
  isCurrent: boolean
  isSelected: boolean
  onSelect: () => void
}) {
  const getStyles = () => {
    switch (data.status) {
      case "complete":
        return {
          bg: "bg-accent",
          ring: isSelected ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "",
          glow: true,
          textColor: "text-accent-foreground"
        }
      case "partial":
        return {
          bg: "bg-muted-foreground/40",
          ring: isSelected ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "",
          glow: false,
          textColor: "text-foreground/80"
        }
      case "current":
        return {
          bg: "bg-secondary",
          ring: isSelected ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "ring-2 ring-accent ring-offset-1 ring-offset-background",
          glow: true,
          textColor: "text-foreground"
        }
      case "incomplete":
        return {
          bg: "bg-destructive/60",
          ring: isSelected ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "",
          glow: false,
          textColor: "text-destructive-foreground"
        }
      case "future":
      default:
        return {
          bg: "bg-secondary/50",
          ring: isSelected ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "",
          glow: false,
          textColor: "text-muted-foreground/50"
        }
    }
  }

  const styles = getStyles()

  return (
    <motion.button
      onClick={onSelect}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ 
        opacity: 1, 
        scale: isSelected ? 1.2 : 1,
      }}
      transition={{ 
        delay: 0.4 + index * 0.008, 
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative aspect-square rounded-md flex items-center justify-center
        transition-all duration-200 cursor-pointer
        ${styles.bg} ${styles.ring}
      `}
    >
      {/* Glow effect for completed/current days */}
      {styles.glow && (
        <div 
          className="absolute inset-0 rounded-md opacity-50"
          style={{ 
            background: data.status === "complete" 
              ? "radial-gradient(circle, oklch(0.75 0.18 85 / 0.4) 0%, transparent 70%)"
              : "radial-gradient(circle, oklch(0.75 0.18 85 / 0.3) 0%, transparent 70%)"
          }}
        />
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {data.status === "complete" ? (
          <Check className="w-3 h-3 text-accent-foreground" strokeWidth={3} />
        ) : (
          <span className={`text-[9px] font-medium ${styles.textColor}`}>
            {data.day}
          </span>
        )}
      </div>

      {/* Current day pulse animation */}
      {isCurrent && (
        <motion.div
          className="absolute inset-0 rounded-md border-2 border-accent"
          initial={{ opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 1.3 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
        />
      )}
    </motion.button>
  )
}
