"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ProgressRing } from "@/components/progress-ring"
import { TaskItem } from "@/components/task-item"
import { TaskDetailPanel } from "@/components/task-detail-panel"
import { CustomTaskManager } from "@/components/custom-task-manager"
import { BottomNav } from "@/components/bottom-nav"
import {
  initChallenge,
  toggleTaskInState,
  updateTaskDetails,
  addCustomTask,
  editCustomTask,
  deleteCustomTask,
  savePhoto,
  loadPhoto,
  type ChallengeState,
  type Task,
  type TaskDetails,
  DEFAULT_TASKS,
  loadProfileName,
  isLoggedIn,
} from "@/lib/storage"

export default function DailyDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("home")
  const totalDays = 75

  const [challenge, setChallenge] = useState<ChallengeState | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const [photoData, setPhotoData] = useState<string | null>(null)
  const [profileName, setProfileName] = useState("")

  useEffect(() => {
    // Auth guard
    if (!isLoggedIn()) {
      router.replace("/auth")
      return
    }
    const state = initChallenge()
    setChallenge(state)
    const photo = loadPhoto(state.currentDay)
    setPhotoData(photo)
    setProfileName(loadProfileName())
    setHydrated(true)
  }, [router])

  // ── Derived values ────────────────────────────────────────────────────────
  const currentDay = challenge?.currentDay ?? 1
  const todayRecord = challenge?.days.find((d) => d.day === currentDay)
  const tasks: Task[] = todayRecord?.tasks ?? DEFAULT_TASKS
  const completedCount = tasks.filter((t) => t.completed).length
  const progress = (completedCount / tasks.length) * 100
  const challengeComplete = currentDay > 75

  // ── Handlers ──────────────────────────────────────────────────────────────
  const toggleTask = (taskId: string) => {
    if (!challenge || challengeComplete) return
    const updated = toggleTaskInState(challenge, taskId)
    setChallenge(updated)
  }

  const handleUpdateDetails = (taskId: string, details: Partial<TaskDetails>) => {
    if (!challenge) return
    const updated = updateTaskDetails(challenge, taskId, details)
    setChallenge(updated)
  }

  const handlePhotoUpload = (base64: string) => {
    if (!challenge) return
    if (base64) {
      savePhoto(challenge.currentDay, base64)
      setPhotoData(base64)
    } else {
      // Remove photo
      savePhoto(challenge.currentDay, "")
      setPhotoData(null)
    }
  }

  const handleAddCustomTask = (title: string, subtitle: string) => {
    if (!challenge) return
    setChallenge(addCustomTask(challenge, title, subtitle))
  }

  const handleEditCustomTask = (taskId: string, title: string, subtitle: string) => {
    if (!challenge) return
    setChallenge(editCustomTask(challenge, taskId, title, subtitle))
  }

  const handleDeleteCustomTask = (taskId: string) => {
    if (!challenge) return
    setChallenge(deleteCustomTask(challenge, taskId))
  }

  // ── Loading ───────────────────────────────────────────────────────────────
  if (!hydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-muted-foreground text-sm"
        >
          Loading...
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Ambient background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.18 85 / 0.15) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Mobile Frame */}
      <div className="relative max-w-md mx-auto px-6 pt-16 pb-40">
        {/* Header */}
        <motion.header
          className="mb-12"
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
            75 Hard Challenge
          </motion.p>
          <h1 className="text-4xl font-light tracking-tight text-foreground">
            Day{" "}
            <span className="font-semibold">
              {challengeComplete ? "75 ✓" : currentDay}
            </span>
          </h1>
          {profileName && (
            <motion.p
              className="text-sm text-muted-foreground mt-2 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Keep going, {profileName.split(" ")[0]}
            </motion.p>
          )}
        </motion.header>

        {/* Progress Ring */}
        <motion.div
          className="flex justify-center mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProgressRing
            progress={progress}
            currentDay={challengeComplete ? 75 : currentDay}
            totalDays={totalDays}
          />
        </motion.div>

        {/* Tasks Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-foreground tracking-tight">
                Today&apos;s Tasks
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {challengeComplete
                  ? "Challenge complete!"
                  : "Complete all to advance"}
              </p>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-light text-accent">
                {completedCount}
              </span>
              <span className="text-sm text-muted-foreground">
                /{tasks.length}
              </span>
            </div>
          </div>

          {/* Task List */}
          <div className="flex flex-col gap-3">
            {tasks.map((task, index) => (
              <TaskItem
                key={task.id}
                icon={task.icon}
                title={task.title}
                subtitle={task.subtitle}
                completed={task.completed}
                onToggle={() => toggleTask(task.id)}
                index={index}
              >
                <TaskDetailPanel
                  task={task}
                  dayNumber={currentDay}
                  onUpdateDetails={(details) =>
                    handleUpdateDetails(task.id, details)
                  }
                  onPhotoUpload={handlePhotoUpload}
                  photoData={task.id === "photo" ? photoData : null}
                />
              </TaskItem>
            ))}
          </div>

          {/* Custom Task Manager */}
          <div className="mt-6">
            <CustomTaskManager
              customTasks={challenge?.customTasks ?? []}
              onAdd={handleAddCustomTask}
              onEdit={handleEditCustomTask}
              onDelete={handleDeleteCustomTask}
            />
          </div>

          {/* Motivational footer */}
          <motion.p
            className="text-center text-sm text-muted-foreground mt-10 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            {challengeComplete
              ? "You crushed 75 Hard. Legend."
              : completedCount === tasks.length
                ? "Perfect day. Keep pushing."
                : `${tasks.length - completedCount} tasks remaining`}
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
