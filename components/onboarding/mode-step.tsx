"use client"

import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Shield, Sparkles, Check } from "lucide-react"
import type { OnboardingData } from "@/app/onboarding/page"

interface ModeStepProps {
  data: OnboardingData
  updateData: (updates: Partial<OnboardingData>) => void
  onNext: () => void
  onBack: () => void
}

const modes = [
  {
    id: "strict" as const,
    icon: Shield,
    title: "Strict Mode",
    subtitle: "Original 75 Hard rules",
    description: "Miss a single task and you restart from Day 1. No exceptions.",
    features: [
      "Zero tolerance for missed tasks",
      "Full reset on any failure",
      "Maximum mental challenge",
    ],
    recommended: true,
  },
  {
    id: "flexible" as const,
    icon: Sparkles,
    title: "Flexible Mode",
    subtitle: "Customized experience",
    description: "Track progress without the full reset penalty. Build habits at your pace.",
    features: [
      "Continue after missed days",
      "Focus on consistency over perfection",
      "Personalized streak tracking",
    ],
    recommended: false,
  },
]

export function ModeStep({ data, updateData, onNext, onBack }: ModeStepProps) {
  const selectMode = (mode: "strict" | "flexible") => {
    updateData({ mode })
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-12rem)]">
      {/* Header */}
      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-3xl font-light text-foreground tracking-tight mb-3">
          Choose your <span className="font-semibold">challenge mode</span>
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          How do you want to approach your transformation?
        </p>
      </motion.div>

      {/* Mode options */}
      <div className="flex-1 flex flex-col gap-4">
        {modes.map((mode, index) => {
          const isSelected = data.mode === mode.id
          const Icon = mode.icon

          return (
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <button
                onClick={() => selectMode(mode.id)}
                className={`relative w-full text-left p-6 rounded-3xl border-2 transition-all duration-300 ${
                  isSelected
                    ? "bg-secondary/60 border-accent shadow-[0_0_40px_oklch(0.75_0.18_85_/_0.15)]"
                    : "bg-secondary/20 border-border hover:border-accent/30 hover:bg-secondary/40"
                }`}
              >
                {/* Recommended badge */}
                {mode.recommended && (
                  <span className="absolute -top-3 right-6 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                    Recommended
                  </span>
                )}

                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                      isSelected
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-0.5">
                      {mode.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{mode.subtitle}</p>
                  </div>
                  
                  {/* Selection indicator */}
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? "bg-accent border-accent"
                        : "border-muted-foreground"
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      >
                        <Check className="w-3 h-3 text-accent-foreground" />
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {mode.description}
                </p>

                {/* Features */}
                <div className="flex flex-col gap-2">
                  {mode.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isSelected ? "bg-accent" : "bg-muted-foreground"
                        }`}
                      />
                      <span
                        className={
                          isSelected ? "text-foreground" : "text-muted-foreground"
                        }
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Navigation */}
      <motion.div
        className="flex gap-3 pt-8 pb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <button
          onClick={onBack}
          className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl border border-border text-foreground font-medium transition-colors hover:bg-secondary"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          onClick={onNext}
          disabled={!data.mode}
          className="group flex-1 flex items-center justify-center gap-3 bg-accent text-accent-foreground py-4 px-8 rounded-2xl font-medium text-base transition-all duration-300 hover:shadow-[0_0_40px_oklch(0.75_0.18_85_/_0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
          <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </motion.div>
    </div>
  )
}
