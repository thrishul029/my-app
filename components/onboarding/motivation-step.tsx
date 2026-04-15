"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Flame, Scale, Heart, Check, Rocket } from "lucide-react"
import { useRouter } from "next/navigation"
import type { OnboardingData } from "@/app/onboarding/page"

interface MotivationStepProps {
  data: OnboardingData
  updateData: (updates: Partial<OnboardingData>) => void
  onBack: () => void
}

const motivationStyles = [
  {
    id: "harsh" as const,
    icon: Flame,
    title: "Harsh",
    description: "Direct, no-nonsense feedback. Push through or fail trying.",
    quote: '"Excuses are for the weak. Get it done."',
    color: "oklch(0.65 0.2 25)",
  },
  {
    id: "balanced" as const,
    icon: Scale,
    title: "Balanced",
    description: "Honest feedback with constructive encouragement.",
    quote: '"You missed today, but tomorrow is a new opportunity."',
    color: "oklch(0.75 0.18 85)",
  },
  {
    id: "supportive" as const,
    icon: Heart,
    title: "Supportive",
    description: "Gentle reminders focused on progress, not perfection.",
    quote: '"Every small step counts. Keep going!"',
    color: "oklch(0.7 0.15 160)",
  },
]

export function MotivationStep({ data, updateData, onBack }: MotivationStepProps) {
  const router = useRouter()

  const selectMotivation = (motivation: "harsh" | "balanced" | "supportive") => {
    updateData({ motivation })
  }

  const handleComplete = () => {
    // Navigate to dashboard
    router.push("/")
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
          How should we <span className="font-semibold">motivate you</span>?
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          Choose the coaching style that pushes you best.
        </p>
      </motion.div>

      {/* Options */}
      <div className="flex-1 flex flex-col gap-4">
        {motivationStyles.map((style, index) => {
          const isSelected = data.motivation === style.id
          const Icon = style.icon

          return (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <button
                onClick={() => selectMotivation(style.id)}
                className={`relative w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
                  isSelected
                    ? "bg-secondary/60 border-accent shadow-[0_0_40px_oklch(0.75_0.18_85_/_0.15)]"
                    : "bg-secondary/20 border-border hover:border-accent/30 hover:bg-secondary/40"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300"
                    style={{
                      backgroundColor: isSelected
                        ? `color-mix(in oklch, ${style.color} 20%, transparent)`
                        : undefined,
                      color: isSelected ? style.color : undefined,
                    }}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isSelected ? "" : "text-muted-foreground"
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {style.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {style.description}
                    </p>
                  </div>

                  {/* Selection */}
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

                {/* Quote preview */}
                {isSelected && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 pt-4 border-t border-border text-sm italic text-muted-foreground"
                  >
                    {style.quote}
                  </motion.p>
                )}
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Summary and CTA */}
      {data.motivation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-5 rounded-2xl bg-accent/10 border border-accent/20"
        >
          <h4 className="text-sm font-semibold text-accent mb-2">
            Your 75 Hard Setup
          </h4>
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span className="px-3 py-1 rounded-full bg-secondary">
              {data.tasks.filter((t) => t.enabled).length} daily habits
            </span>
            <span className="px-3 py-1 rounded-full bg-secondary capitalize">
              {data.mode} mode
            </span>
            <span className="px-3 py-1 rounded-full bg-secondary capitalize">
              {data.motivation} coaching
            </span>
          </div>
        </motion.div>
      )}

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
          onClick={handleComplete}
          disabled={!data.motivation}
          className="group flex-1 flex items-center justify-center gap-3 bg-accent text-accent-foreground py-4 px-8 rounded-2xl font-medium text-base transition-all duration-300 hover:shadow-[0_0_40px_oklch(0.75_0.18_85_/_0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Start Day 1
          <Rocket className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </motion.div>
    </div>
  )
}
