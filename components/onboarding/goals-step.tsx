"use client"

import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Plus, X, Dumbbell, BookOpen, Droplets, Apple, Camera, Sparkles } from "lucide-react"
import { useState } from "react"
import type { OnboardingData } from "@/app/onboarding/page"

interface GoalsStepProps {
  data: OnboardingData
  updateData: (updates: Partial<OnboardingData>) => void
  onNext: () => void
  onBack: () => void
}

const iconMap: Record<string, React.ReactNode> = {
  "workout-1": <Dumbbell className="w-5 h-5" />,
  "workout-2": <Dumbbell className="w-5 h-5" />,
  "read": <BookOpen className="w-5 h-5" />,
  "water": <Droplets className="w-5 h-5" />,
  "diet": <Apple className="w-5 h-5" />,
  "photo": <Camera className="w-5 h-5" />,
}

export function GoalsStep({ data, updateData, onNext, onBack }: GoalsStepProps) {
  const [newTaskName, setNewTaskName] = useState("")
  const [isAdding, setIsAdding] = useState(false)

  const toggleTask = (id: string) => {
    updateData({
      tasks: data.tasks.map((t) =>
        t.id === id ? { ...t, enabled: !t.enabled } : t
      ),
    })
  }

  const addTask = () => {
    if (newTaskName.trim()) {
      updateData({
        tasks: [
          ...data.tasks,
          { id: `custom-${Date.now()}`, name: newTaskName.trim(), enabled: true },
        ],
      })
      setNewTaskName("")
      setIsAdding(false)
    }
  }

  const removeTask = (id: string) => {
    updateData({
      tasks: data.tasks.filter((t) => t.id !== id),
    })
  }

  const enabledCount = data.tasks.filter((t) => t.enabled).length

  return (
    <div className="flex flex-col min-h-[calc(100vh-12rem)]">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-3xl font-light text-foreground tracking-tight mb-3">
          Set your <span className="font-semibold">daily goals</span>
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          These habits will shape your 75-day transformation. Toggle what matters to you.
        </p>
      </motion.div>

      {/* Tasks */}
      <div className="flex-1">
        <div className="flex flex-col gap-3">
          {data.tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.05,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div
                className={`relative flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  task.enabled
                    ? "bg-secondary/50 border-accent/30"
                    : "bg-secondary/20 border-border opacity-50"
                }`}
                onClick={() => toggleTask(task.id)}
              >
                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                    task.enabled
                      ? "bg-accent/20 text-accent"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {iconMap[task.id] || <Sparkles className="w-5 h-5" />}
                </div>

                {/* Content */}
                <span
                  className={`flex-1 font-medium transition-colors duration-300 ${
                    task.enabled ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {task.name}
                </span>

                {/* Toggle / Remove */}
                {task.id.startsWith("custom-") ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      removeTask(task.id)
                    }}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <div
                    className={`w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                      task.enabled
                        ? "bg-accent border-accent"
                        : "border-muted-foreground"
                    }`}
                  >
                    {task.enabled && (
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-3 h-3 text-accent-foreground"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </motion.svg>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Add custom task */}
          {isAdding ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="flex items-center gap-3 p-4 rounded-2xl border border-accent/30 bg-secondary/30"
            >
              <input
                type="text"
                value={newTaskName}
                onChange={(e) => setNewTaskName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTask()}
                placeholder="Enter habit name..."
                className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                autoFocus
              />
              <button
                onClick={addTask}
                disabled={!newTaskName.trim()}
                className="px-4 py-2 rounded-xl bg-accent text-accent-foreground text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setIsAdding(false)
                  setNewTaskName("")
                }}
                className="p-2 rounded-xl hover:bg-muted transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </motion.div>
          ) : (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              onClick={() => setIsAdding(true)}
              className="flex items-center justify-center gap-2 p-4 rounded-2xl border border-dashed border-border text-muted-foreground hover:border-accent/50 hover:text-accent transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Add custom habit</span>
            </motion.button>
          )}
        </div>

        {/* Counter */}
        <motion.p
          className="text-center text-sm text-muted-foreground mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {enabledCount} habit{enabledCount !== 1 ? "s" : ""} selected
        </motion.p>
      </div>

      {/* Navigation */}
      <motion.div
        className="flex gap-3 pt-8 pb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <button
          onClick={onBack}
          className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl border border-border text-foreground font-medium transition-colors hover:bg-secondary"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          onClick={onNext}
          disabled={enabledCount === 0}
          className="group flex-1 flex items-center justify-center gap-3 bg-accent text-accent-foreground py-4 px-8 rounded-2xl font-medium text-base transition-all duration-300 hover:shadow-[0_0_40px_oklch(0.75_0.18_85_/_0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
          <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </motion.div>
    </div>
  )
}
