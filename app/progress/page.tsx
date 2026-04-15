"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { BottomNav } from "@/components/bottom-nav"
import { DayGrid } from "@/components/progress/day-grid"
import { StatsCard } from "@/components/progress/stats-card"
import { WeeklyInsights } from "@/components/progress/weekly-insights"
import { WeeklyChart } from "@/components/progress/weekly-chart"
import {
  Flame,
  Target,
  Zap,
  X,
  Check,
  Droplets,
  BookOpen,
  Camera,
  Dumbbell,
  Apple,
} from "lucide-react"
import { AnimatePresence } from "framer-motion"
import {
  loadChallenge,
  getCompletedDaysCount,
  getCurrentStreak,
  getLongestStreak,
  getWeeklyChartData,
  isLoggedIn,
  type ChallengeState,
} from "@/lib/storage"

type DayData = {
  day: number
  status: "complete" | "partial" | "incomplete" | "current" | "future"
  tasksCompleted: number
  totalTasks: number
}

/** Build the 75-day grid from real challenge data */
function buildDayGrid(challenge: ChallengeState | null): DayData[] {
  const days: DayData[] = []
  const currentDay = challenge?.currentDay ?? 1

  for (let i = 1; i <= 75; i++) {
    const record = challenge?.days.find((d) => d.day === i)

    if (i === currentDay && currentDay <= 75) {
      // Today
      const done = record?.tasks.filter((t) => t.completed).length ?? 0
      days.push({
        day: i,
        status: "current",
        tasksCompleted: done,
        totalTasks: 6,
      })
    } else if (record) {
      // Past day with data
      const done = record.tasks.filter((t) => t.completed).length
      days.push({
        day: i,
        status: record.completed
          ? "complete"
          : done > 0
            ? "partial"
            : "incomplete",
        tasksCompleted: done,
        totalTasks: 6,
      })
    } else {
      // Future day
      days.push({
        day: i,
        status: "future",
        tasksCompleted: 0,
        totalTasks: 6,
      })
    }
  }
  return days
}

/** Calculate weekly task-level stats from real data */
function buildWeeklyHabits(challenge: ChallengeState | null) {
  // Look at the last 7 day records (or fewer if not enough history)
  const records = challenge?.days.slice(-7) ?? []
  const total = records.length || 1

  const count = (taskId: string) =>
    records.filter(
      (r) => r.tasks.find((t) => t.id === taskId)?.completed
    ).length

  return [
    {
      id: "workout",
      name: "Workouts",
      completed: count("workout-1") + count("workout-2"),
      total: total * 2,
      color: "oklch(0.75 0.18 85)",
    },
    {
      id: "reading",
      name: "Reading",
      completed: count("read"),
      total,
      color: "oklch(0.65 0.15 200)",
    },
    {
      id: "water",
      name: "Water",
      completed: count("water"),
      total,
      color: "oklch(0.6 0.15 230)",
    },
    {
      id: "diet",
      name: "Diet",
      completed: count("diet"),
      total,
      color: "oklch(0.65 0.2 25)",
    },
    {
      id: "photo",
      name: "Photos",
      completed: count("photo"),
      total,
      color: "oklch(0.6 0.15 300)",
    },
  ]
}

export default function ProgressPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("progress")
  const [selectedDay, setSelectedDay] = useState<DayData | null>(null)
  const [challenge, setChallenge] = useState<ChallengeState | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    if (!isLoggedIn()) { router.replace("/auth"); return }
    setChallenge(loadChallenge())
    setHydrated(true)
  }, [router])

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground text-sm">Loading...</div>
      </div>
    )
  }

  const days = buildDayGrid(challenge)
  const currentDay = challenge?.currentDay ?? 1
  const completedDays = getCompletedDaysCount(challenge!)
  const currentStreak = getCurrentStreak(challenge!)
  const longestStreak = getLongestStreak(challenge!)
  const completionRate =
    currentDay > 0
      ? Math.round((completedDays / Math.min(currentDay, 75)) * 100)
      : 0
  const weeklyHabits = buildWeeklyHabits(challenge)
  const chartData = challenge ? getWeeklyChartData(challenge) : []

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-15"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.18 85 / 0.2) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-0 w-[400px] h-[400px] opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.6 0.15 180 / 0.3) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="relative max-w-md mx-auto px-6 pt-16 pb-40">
        {/* Header */}
        <motion.header
          className="mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.p
            className="text-[11px] font-semibold text-accent uppercase tracking-[0.25em] mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Your Journey
          </motion.p>
          <h1 className="text-4xl font-light tracking-tight text-foreground">
            Progress
          </h1>
        </motion.header>

        {/* Hero Stats Row */}
        <motion.div
          className="grid grid-cols-2 gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.15,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {/* Completion Percentage - Large */}
          <div className="col-span-2 relative overflow-hidden rounded-3xl bg-card/50 backdrop-blur-xl border border-border/50 p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Completion Rate
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl font-extralight tracking-tight text-foreground">
                    {completionRate}
                  </span>
                  <span className="text-2xl font-light text-muted-foreground">
                    %
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {completedDays} of {Math.min(currentDay, 75)} days complete
                </p>
              </div>
              <div className="relative">
                <svg
                  className="w-24 h-24 -rotate-90"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="oklch(0.75 0.18 85)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 42}
                    initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                    animate={{
                      strokeDashoffset:
                        2 * Math.PI * 42 * (1 - completionRate / 100),
                    }}
                    transition={{
                      delay: 0.5,
                      duration: 1.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </svg>
                <div
                  className="absolute inset-0 rounded-full opacity-40"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.75 0.18 85 / 0.3) 0%, transparent 70%)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Current Streak */}
          <StatsCard
            icon={Flame}
            label="Current Streak"
            value={currentStreak}
            suffix="days"
            delay={0.2}
            accentColor="oklch(0.75 0.18 85)"
          />

          {/* Longest Streak */}
          <StatsCard
            icon={Zap}
            label="Best Streak"
            value={longestStreak}
            suffix="days"
            delay={0.25}
            accentColor="oklch(0.6 0.15 180)"
          />
        </motion.div>

        {/* 75 Day Calendar Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mb-10"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-foreground tracking-tight">
                75 Day Calendar
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Tap any day for details
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                <span>Done</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/50" />
                <span>Partial</span>
              </div>
            </div>
          </div>

          <DayGrid
            days={days}
            currentDay={Math.min(currentDay, 75)}
            selectedDay={selectedDay?.day ?? null}
            onDaySelect={(day) =>
              setSelectedDay(day.day === selectedDay?.day ? null : day)
            }
          />
        </motion.section>

        {/* Weekly Insights — now data-driven */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-foreground tracking-tight">
                This Week
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Your habit performance
              </p>
            </div>
          </div>

          <WeeklyInsights habits={weeklyHabits} />
        </motion.section>

        {/* Weekly Progress Chart */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-6"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-foreground tracking-tight">
                Weekly Progress
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Task completion over time
              </p>
            </div>
          </div>

          <WeeklyChart data={chartData} />
        </motion.section>

        {/* Motivational Quote */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-sm text-muted-foreground font-light italic">
            {`"The only bad workout is the one that didn't happen."`}
          </p>
        </motion.div>
      </div>

      {/* Day Detail Panel */}
      <AnimatePresence>
        {selectedDay && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50"
          >
            <div className="max-w-md mx-auto">
              <div className="bg-card/95 backdrop-blur-2xl border-t border-border/50 rounded-t-3xl shadow-2xl">
                {/* Handle */}
                <div className="flex justify-center pt-3 pb-2">
                  <div className="w-10 h-1 bg-muted-foreground/30 rounded-full" />
                </div>

                <div className="px-6 pb-10">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-semibold text-foreground">
                        Day {selectedDay.day}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {selectedDay.status === "complete" &&
                          "All tasks completed"}
                        {selectedDay.status === "partial" &&
                          `${selectedDay.tasksCompleted}/${selectedDay.totalTasks} tasks completed`}
                        {selectedDay.status === "incomplete" && "Day missed"}
                        {selectedDay.status === "current" &&
                          "Today - In progress"}
                        {selectedDay.status === "future" && "Upcoming"}
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedDay(null)}
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center"
                    >
                      <X className="w-5 h-5 text-muted-foreground" />
                    </motion.button>
                  </div>

                  {/* Tasks Grid */}
                  {selectedDay.status !== "future" && (
                    <div className="grid grid-cols-2 gap-3">
                      {(() => {
                        // Try to get real task data for this day
                        const record = challenge?.days.find(
                          (d) => d.day === selectedDay.day
                        )
                        const taskDefs = [
                          { icon: Dumbbell, label: "Workout 1", id: "workout-1" },
                          { icon: Dumbbell, label: "Workout 2", id: "workout-2" },
                          { icon: BookOpen, label: "Read 10 pages", id: "read" },
                          { icon: Droplets, label: "Drink 1 gallon", id: "water" },
                          { icon: Apple, label: "Follow diet", id: "diet" },
                          { icon: Camera, label: "Progress photo", id: "photo" },
                        ]
                        return taskDefs.map((task, i) => {
                          const done = record
                            ? record.tasks.find((t) => t.id === task.id)
                                ?.completed ?? false
                            : false
                          return (
                            <motion.div
                              key={task.label}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.05 }}
                              className={`
                                flex items-center gap-3 p-4 rounded-2xl border transition-all
                                ${
                                  done
                                    ? "bg-accent/10 border-accent/30"
                                    : "bg-secondary/50 border-border/50"
                                }
                              `}
                            >
                              <div
                                className={`
                                w-9 h-9 rounded-xl flex items-center justify-center
                                ${done ? "bg-accent" : "bg-muted"}
                              `}
                              >
                                {done ? (
                                  <Check
                                    className="w-4 h-4 text-accent-foreground"
                                    strokeWidth={3}
                                  />
                                ) : (
                                  <task.icon className="w-4 h-4 text-muted-foreground" />
                                )}
                              </div>
                              <span
                                className={`text-sm font-medium ${
                                  done
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {task.label}
                              </span>
                            </motion.div>
                          )
                        })
                      })()}
                    </div>
                  )}

                  {selectedDay.status === "future" && (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full bg-secondary mx-auto flex items-center justify-center mb-4">
                        <Target className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-muted-foreground">
                        This day hasn&apos;t started yet
                      </p>
                      <p className="text-sm text-muted-foreground/60 mt-1">
                        Keep pushing forward!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
