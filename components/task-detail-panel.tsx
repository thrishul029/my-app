"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Upload, X, Dumbbell, Droplets, BookOpen, Salad, Camera } from "lucide-react"
import type { Task, TaskDetails } from "@/lib/storage"

interface TaskDetailPanelProps {
  task: Task
  dayNumber: number
  onUpdateDetails: (details: Partial<TaskDetails>) => void
  onPhotoUpload: (base64: string) => void
  photoData: string | null
}

const workoutTypes = ["Push", "Pull", "Legs", "Cardio", "Other"] as const

export function TaskDetailPanel({
  task,
  dayNumber,
  onUpdateDetails,
  onPhotoUpload,
  photoData,
}: TaskDetailPanelProps) {
  const [open, setOpen] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const details = task.details ?? {}

  // Don't show expand for custom tasks (they have no detail fields)
  if (task.isCustom) return null

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const base64 = reader.result as string
      onPhotoUpload(base64)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="mt-1">
      <button
        onClick={(e) => {
          e.stopPropagation()
          setOpen(!open)
        }}
        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors ml-17"
      >
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
        <span>{open ? "Hide details" : "Add details"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div
              className="mt-3 ml-17 space-y-3 p-4 rounded-xl bg-secondary/30 border border-border/30"
              onClick={(e) => e.stopPropagation()}
            >
              {/* ── Workout Details ────────────────────── */}
              {(task.id === "workout-1" || task.id === "workout-2") && (
                <>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">
                      Workout Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {workoutTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => onUpdateDetails({ workoutType: type })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            details.workoutType === type
                              ? "bg-accent text-accent-foreground"
                              : "bg-secondary text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">
                      Exercises
                    </label>
                    <textarea
                      value={details.exercises ?? ""}
                      onChange={(e) => onUpdateDetails({ exercises: e.target.value })}
                      placeholder="e.g., Bench press 3x10, Squats 4x8..."
                      className="w-full bg-background/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 resize-none h-20 focus:outline-none focus:ring-1 focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">
                      Weights
                    </label>
                    <input
                      value={details.weights ?? ""}
                      onChange={(e) => onUpdateDetails({ weights: e.target.value })}
                      placeholder="e.g., 60kg bench, 80kg squat"
                      className="w-full bg-background/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
                    />
                  </div>
                </>
              )}

              {/* ── Water Details ──────────────────────── */}
              {task.id === "water" && (
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">
                    Liters consumed today
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={details.liters ?? ""}
                      onChange={(e) =>
                        onUpdateDetails({ liters: parseFloat(e.target.value) || 0 })
                      }
                      placeholder="3.8"
                      className="w-24 bg-background/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
                    />
                    <span className="text-sm text-muted-foreground">liters</span>
                    {(details.liters ?? 0) >= 3.8 && (
                      <span className="text-xs text-accent font-medium">Goal reached!</span>
                    )}
                  </div>
                </div>
              )}

              {/* ── Reading Details ────────────────────── */}
              {task.id === "read" && (
                <>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">
                      Book Name
                    </label>
                    <input
                      value={details.bookName ?? ""}
                      onChange={(e) => onUpdateDetails({ bookName: e.target.value })}
                      placeholder="e.g., Atomic Habits"
                      className="w-full bg-background/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">
                      Pages Read
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        value={details.pagesRead ?? ""}
                        onChange={(e) =>
                          onUpdateDetails({ pagesRead: parseInt(e.target.value) || 0 })
                        }
                        placeholder="10"
                        className="w-20 bg-background/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
                      />
                      <span className="text-sm text-muted-foreground">pages</span>
                    </div>
                  </div>
                </>
              )}

              {/* ── Diet Details ───────────────────────── */}
              {task.id === "diet" && (
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">
                    Diet Notes
                  </label>
                  <textarea
                    value={details.dietNotes ?? ""}
                    onChange={(e) => onUpdateDetails({ dietNotes: e.target.value })}
                    placeholder="What did you eat today? Any temptations resisted?"
                    className="w-full bg-background/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 resize-none h-20 focus:outline-none focus:ring-1 focus:ring-accent/50"
                  />
                </div>
              )}

              {/* ── Photo Upload ───────────────────────── */}
              {task.id === "photo" && (
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">
                    Progress Photo
                  </label>
                  {photoData ? (
                    <div className="relative">
                      <img
                        src={photoData}
                        alt={`Day ${dayNumber} progress`}
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <button
                        onClick={() => onPhotoUpload("")}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-background/80 backdrop-blur flex items-center justify-center"
                      >
                        <X className="w-4 h-4 text-foreground" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileRef.current?.click()}
                      className="w-full h-32 border-2 border-dashed border-border/50 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-accent/50 transition-colors"
                    >
                      <Upload className="w-6 h-6 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        Tap to upload photo
                      </span>
                    </button>
                  )}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
