"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Pencil, Trash2, X, Check } from "lucide-react"
import type { Task } from "@/lib/storage"

interface CustomTaskManagerProps {
  customTasks: Task[]
  onAdd: (title: string, subtitle: string) => void
  onEdit: (taskId: string, title: string, subtitle: string) => void
  onDelete: (taskId: string) => void
}

export function CustomTaskManager({
  customTasks,
  onAdd,
  onEdit,
  onDelete,
}: CustomTaskManagerProps) {
  const [showAdd, setShowAdd] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")

  const handleAdd = () => {
    if (!title.trim()) return
    onAdd(title.trim(), subtitle.trim() || "Custom task")
    setTitle("")
    setSubtitle("")
    setShowAdd(false)
  }

  const handleEdit = (taskId: string) => {
    if (!title.trim()) return
    onEdit(taskId, title.trim(), subtitle.trim() || "Custom task")
    setTitle("")
    setSubtitle("")
    setEditingId(null)
  }

  const startEdit = (task: Task) => {
    setEditingId(task.id)
    setTitle(task.title)
    setSubtitle(task.subtitle)
  }

  return (
    <div className="space-y-3">
      {/* Existing custom tasks */}
      {customTasks.length > 0 && (
        <div className="space-y-2">
          {customTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-border/50"
            >
              {editingId === task.id ? (
                <div className="flex-1 space-y-2">
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-background/50 border border-border/50 rounded-lg px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent/50"
                    placeholder="Task name"
                    autoFocus
                  />
                  <input
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    className="w-full bg-background/50 border border-border/50 rounded-lg px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent/50"
                    placeholder="Description"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(task.id)}
                      className="px-3 py-1.5 rounded-lg bg-accent text-accent-foreground text-xs font-medium"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => { setEditingId(null); setTitle(""); setSubtitle("") }}
                      className="px-3 py-1.5 rounded-lg bg-secondary text-muted-foreground text-xs font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <Plus className="w-4 h-4 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{task.subtitle}</p>
                  </div>
                  <button
                    onClick={() => startEdit(task)}
                    className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                  <button
                    onClick={() => onDelete(task.id)}
                    className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center hover:bg-destructive/20 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-destructive" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add new task form */}
      <AnimatePresence>
        {showAdd ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 rounded-xl bg-card/50 border border-accent/30 space-y-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-background/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
                placeholder="Task name (e.g., Meditate)"
                autoFocus
              />
              <input
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full bg-background/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
                placeholder="Description (e.g., 10 minutes)"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAdd}
                  disabled={!title.trim()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-accent-foreground text-sm font-medium disabled:opacity-40 transition-opacity"
                >
                  <Check className="w-4 h-4" />
                  Add Task
                </button>
                <button
                  onClick={() => { setShowAdd(false); setTitle(""); setSubtitle("") }}
                  className="px-4 py-2 rounded-xl bg-secondary text-muted-foreground text-sm font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => { setShowAdd(true); setEditingId(null) }}
            className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl border-2 border-dashed border-border/50 hover:border-accent/50 transition-colors group"
          >
            <Plus className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              Add Custom Task
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
