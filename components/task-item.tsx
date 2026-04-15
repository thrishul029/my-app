"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Check, Dumbbell, BookOpen, Droplets, Salad, Camera, Star } from "lucide-react"

interface TaskItemProps {
  icon: "workout" | "read" | "water" | "diet" | "photo" | "custom"
  title: string
  subtitle: string
  completed: boolean
  onToggle: () => void
  index: number
  children?: React.ReactNode
}

const iconMap: Record<string, typeof Dumbbell> = {
  workout: Dumbbell,
  read: BookOpen,
  water: Droplets,
  diet: Salad,
  photo: Camera,
  custom: Star,
}

export function TaskItem({ icon, title, subtitle, completed, onToggle, index, children }: TaskItemProps) {
  const Icon = iconMap[icon] || Star

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ 
        delay: 0.15 * index, 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      className="group relative w-full text-left"
    >
      <button onClick={onToggle} className="w-full text-left">
      <div className={`
        relative flex items-center gap-5 p-5 rounded-2xl
        transition-all duration-500 ease-out overflow-hidden
        ${completed 
          ? "bg-accent/[0.08]" 
          : "bg-card/50 hover:bg-card"
        }
      `}>
        {/* Subtle animated border */}
        <div className={`
          absolute inset-0 rounded-2xl transition-all duration-500
          ${completed 
            ? "ring-1 ring-accent/30" 
            : "ring-1 ring-border/50 group-hover:ring-border"
          }
        `} />
        
        {/* Icon container */}
        <div className="relative">
          <div className={`
            relative z-10 flex items-center justify-center w-12 h-12 rounded-xl
            transition-all duration-500
            ${completed 
              ? "bg-accent" 
              : "bg-secondary group-hover:bg-secondary/80"
            }
          `}>
            <AnimatePresence mode="wait">
              {completed ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-accent-foreground"
                >
                  <Check className="w-5 h-5" strokeWidth={3} />
                </motion.div>
              ) : (
                <motion.div
                  key="icon"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-muted-foreground group-hover:text-foreground transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Glow effect */}
          <AnimatePresence>
            {completed && (
              <motion.div
                className="absolute inset-0 rounded-xl"
                style={{ 
                  background: "oklch(0.75 0.18 85)",
                  filter: "blur(16px)"
                }}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0.4 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            )}
          </AnimatePresence>
        </div>
        
        {/* Text content */}
        <div className="flex-1 min-w-0">
          <h3 className={`
            text-base font-medium tracking-tight transition-colors duration-300
            ${completed ? "text-foreground" : "text-foreground/90"}
          `}>
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5 truncate">
            {subtitle}
          </p>
        </div>
        
        {/* Completion indicator */}
        <div className="relative flex-shrink-0">
          <div className={`
            w-2.5 h-2.5 rounded-full transition-all duration-500
            ${completed 
              ? "bg-accent scale-100" 
              : "bg-muted-foreground/30 scale-75 group-hover:scale-100"
            }
          `} />
          <AnimatePresence>
            {completed && (
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ 
                  background: "oklch(0.75 0.18 85)",
                  filter: "blur(6px)"
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.8, scale: 2 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.4 }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
      </button>
      {children}
    </motion.div>
  )
}
