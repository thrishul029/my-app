"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

interface WelcomeStepProps {
  onNext: () => void
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="flex flex-col min-h-[calc(100vh-12rem)]">
      {/* Hero content */}
      <div className="flex-1 flex flex-col justify-center py-12">
        {/* Large number */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span 
            className="text-[180px] font-extralight leading-none tracking-tighter text-foreground"
            style={{
              textShadow: "0 0 120px oklch(0.75 0.18 85 / 0.3)"
            }}
          >
            75
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-3xl font-light text-foreground leading-tight tracking-tight text-balance mb-6">
            <span className="font-semibold">75 days.</span>
            <br />
            No excuses.
            <br />
            <span className="text-accent">Transform</span> your discipline.
          </h1>
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-base text-muted-foreground leading-relaxed max-w-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          A mental toughness program designed to help you develop discipline, 
          grit, and self-confidence through daily habits.
        </motion.p>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pb-8"
      >
        <button
          onClick={onNext}
          className="group w-full flex items-center justify-center gap-3 bg-accent text-accent-foreground py-4 px-8 rounded-2xl font-medium text-base transition-all duration-300 hover:shadow-[0_0_40px_oklch(0.75_0.18_85_/_0.3)] active:scale-[0.98]"
        >
          Begin Your Journey
          <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <p className="text-center text-xs text-muted-foreground mt-4">
          No account required to start
        </p>
      </motion.div>
    </div>
  )
}
