"use client"

import { motion } from "framer-motion"
import { Dumbbell, BookOpen, Droplets, Apple, Camera, TrendingUp, Award } from "lucide-react"

// Icon mapping by habit id
const iconMap: Record<string, React.ElementType> = {
  workout: Dumbbell,
  reading: BookOpen,
  water: Droplets,
  diet: Apple,
  photo: Camera,
}

export interface HabitStat {
  id: string
  name: string
  completed: number
  total: number
  color: string
}

interface WeeklyInsightsProps {
  habits?: HabitStat[]
}

// Default fallback data (shown before hydration or if no props given)
const defaultHabits: HabitStat[] = [
  { id: "workout", name: "Workouts", completed: 0, total: 1, color: "oklch(0.75 0.18 85)" },
  { id: "reading", name: "Reading", completed: 0, total: 1, color: "oklch(0.65 0.15 200)" },
  { id: "water", name: "Water", completed: 0, total: 1, color: "oklch(0.6 0.15 230)" },
  { id: "diet", name: "Diet", completed: 0, total: 1, color: "oklch(0.65 0.2 25)" },
  { id: "photo", name: "Photos", completed: 0, total: 1, color: "oklch(0.6 0.15 300)" },
]

export function WeeklyInsights({ habits = defaultHabits }: WeeklyInsightsProps) {
  // Find strongest habit (highest completion rate)
  const strongestHabit = habits.reduce((prev, curr) =>
    curr.total > 0 && (curr.completed / curr.total) > (prev.completed / Math.max(prev.total, 1))
      ? curr
      : prev
  )

  const weeklyCompletionRate = (() => {
    const totalPossible = habits.reduce((sum, h) => sum + h.total, 0)
    if (totalPossible === 0) return 0
    return Math.round(
      (habits.reduce((sum, h) => sum + h.completed, 0) / totalPossible) * 100
    )
  })()

  // Find habits at 100%
  const perfectHabits = habits.filter(
    (h) => h.total > 0 && h.completed >= h.total
  )

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Weekly Rate */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-xs text-muted-foreground">Weekly Rate</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-light text-foreground">
              {weeklyCompletionRate}
            </span>
            <span className="text-sm text-muted-foreground">%</span>
          </div>
        </motion.div>

        {/* Strongest Habit */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-accent" />
            <span className="text-xs text-muted-foreground">Strongest</span>
          </div>
          <div className="flex items-center gap-2">
            {(() => {
              const Icon = iconMap[strongestHabit.id] ?? Dumbbell
              return (
                <Icon
                  className="w-4 h-4"
                  style={{ color: strongestHabit.color }}
                />
              )
            })()}
            <span className="text-lg font-light text-foreground">
              {strongestHabit.name}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Habit Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 p-5"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />

        <div className="relative space-y-4">
          {habits.map((habit, index) => {
            const Icon = iconMap[habit.id] ?? Dumbbell
            const percentage =
              habit.total > 0
                ? Math.round((habit.completed / habit.total) * 100)
                : 0

            return (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65 + index * 0.05, duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{
                        backgroundColor: habit.color.replace(
                          ")",
                          " / 0.15)"
                        ),
                      }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ color: habit.color }}
                      />
                    </div>
                    <span className="text-sm text-foreground">{habit.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {habit.completed}/{habit.total}
                    </span>
                    <span
                      className="text-sm font-medium"
                      style={{
                        color:
                          percentage === 100
                            ? habit.color
                            : "var(--foreground)",
                      }}
                    >
                      {percentage}%
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: habit.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{
                      delay: 0.8 + index * 0.08,
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Perfect habits callout — only show if there are any */}
      {perfectHabits.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-accent/30 p-4 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.75 0.18 85 / 0.08) 0%, transparent 50%)",
          }}
        >
          <div className="flex items-center justify-center gap-3">
            <div className="flex -space-x-1">
              {perfectHabits.slice(0, 3).map((h, i) => (
                <div
                  key={h.id}
                  className="w-6 h-6 rounded-full bg-accent flex items-center justify-center ring-2 ring-background"
                >
                  <span className="text-[10px] font-bold text-accent-foreground">
                    {h.name[0]}
                  </span>
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-foreground">
                {perfectHabits.length} Perfect Habit
                {perfectHabits.length > 1 ? "s" : ""}
              </p>
              <p className="text-xs text-muted-foreground">
                {perfectHabits.map((h) => h.name).join(", ")} at 100%
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
