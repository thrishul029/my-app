"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Moon, 
  Sun, 
  Bell, 
  BellOff, 
  Clock,
  MessageSquare,
  RotateCcw,
  User,
  ChevronRight,
  Shield,
  HelpCircle,
  LogOut,
  Sparkles,
  Zap,
  Heart,
  Check
} from "lucide-react"
import { BottomNav } from "@/components/bottom-nav"
import { loadChallenge, resetChallenge, loadProfileName, saveProfileName, logout, isLoggedIn } from "@/lib/storage"
import { useTheme } from "next-themes"

type MotivationTone = "harsh" | "balanced" | "supportive"

const motivationTones = [
  { 
    id: "harsh" as const, 
    label: "Harsh", 
    description: "No excuses. Get it done.",
    icon: Zap,
    color: "text-red-400"
  },
  { 
    id: "balanced" as const, 
    label: "Balanced", 
    description: "Push hard, stay grounded.",
    icon: Sparkles,
    color: "text-accent"
  },
  { 
    id: "supportive" as const, 
    label: "Supportive", 
    description: "You&apos;ve got this. Keep going.",
    icon: Heart,
    color: "text-emerald-400"
  },
]

export default function SettingsPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("settings")
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [dailyReminder, setDailyReminder] = useState(true)
  const [motivationTone, setMotivationTone] = useState<MotivationTone>("balanced")
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [showToneSelector, setShowToneSelector] = useState(false)
  const [currentDay, setCurrentDay] = useState(1)
  const [profileName, setProfileName] = useState("")
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState("")

  const darkMode = theme === "dark"
  const setDarkMode = (val: boolean) => setTheme(val ? "dark" : "light")

  // Load current day and profile name from localStorage on mount
  useEffect(() => {
    if (!isLoggedIn()) { router.replace("/auth"); return }
    setMounted(true)
    const challenge = loadChallenge()
    if (challenge) {
      setCurrentDay(Math.min(challenge.currentDay, 75))
    }
    const name = loadProfileName()
    setProfileName(name)
    setNameInput(name)
  }, [])

  const handleSaveName = () => {
    const trimmed = nameInput.trim()
    if (trimmed) {
      setProfileName(trimmed)
      saveProfileName(trimmed)
    }
    setEditingName(false)
  }

  const getInitials = (name: string) => {
    if (!name) return "?"
    const parts = name.trim().split(/\s+/)
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
    return name.slice(0, 2).toUpperCase()
  }

  // Reset handler — wipes localStorage and redirects to home
  const handleReset = () => {
    resetChallenge()
    setShowResetConfirm(false)
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-40 bg-background/80 backdrop-blur-2xl border-b border-border/50"
      >
        <div className="max-w-md mx-auto px-6 py-5">
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Settings</h1>
        </div>
      </motion.header>

      <div className="max-w-md mx-auto px-6 pt-6 space-y-8">
        {/* Profile Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-full flex items-center gap-4 p-4 bg-card rounded-2xl border border-border/50">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent/80 to-accent flex items-center justify-center flex-shrink-0">
              <span className="text-xl font-semibold text-accent-foreground">
                {getInitials(profileName)}
              </span>
            </div>

            {editingName ? (
              <div className="flex-1 min-w-0">
                <input
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveName()
                    if (e.key === "Escape") { setEditingName(false); setNameInput(profileName) }
                  }}
                  onBlur={handleSaveName}
                  autoFocus
                  placeholder="Enter your name"
                  className="w-full bg-background/50 border border-border/50 rounded-xl px-3 py-2 text-base font-medium text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
                />
                <p className="text-sm text-muted-foreground mt-1">Day {currentDay} of 75</p>
              </div>
            ) : (
              <button
                onClick={() => { setEditingName(true); setNameInput(profileName) }}
                className="flex-1 text-left min-w-0"
              >
                <h3 className="text-lg font-medium text-foreground truncate">
                  {profileName || "Tap to set name"}
                </h3>
                <p className="text-sm text-muted-foreground">Day {currentDay} of 75</p>
              </button>
            )}

            {!editingName && (
              <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            )}
          </div>
        </motion.section>

        {/* Appearance Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-1">
            Appearance
          </h2>
          <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
            <SettingsRow
              icon={darkMode ? Moon : Sun}
              iconColor={darkMode ? "text-indigo-400" : "text-amber-400"}
              label="Dark Mode"
              description="Easier on the eyes"
            >
              <Toggle checked={darkMode} onChange={setDarkMode} />
            </SettingsRow>
          </div>
        </motion.section>

        {/* Notifications Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-1">
            Notifications
          </h2>
          <div className="bg-card rounded-2xl border border-border/50 overflow-hidden divide-y divide-border/50">
            <SettingsRow
              icon={notifications ? Bell : BellOff}
              iconColor="text-accent"
              label="Push Notifications"
              description="Get reminded to complete tasks"
            >
              <Toggle checked={notifications} onChange={setNotifications} />
            </SettingsRow>
            <SettingsRow
              icon={Clock}
              iconColor="text-blue-400"
              label="Daily Reminder"
              description="8:00 AM every day"
              disabled={!notifications}
            >
              <Toggle 
                checked={dailyReminder && notifications} 
                onChange={setDailyReminder}
                disabled={!notifications}
              />
            </SettingsRow>
          </div>
        </motion.section>

        {/* Motivation Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-1">
            Motivation
          </h2>
          <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
            <button
              onClick={() => setShowToneSelector(true)}
              className="w-full"
            >
              <SettingsRow
                icon={MessageSquare}
                iconColor="text-emerald-400"
                label="Coaching Tone"
                description={motivationTones.find(t => t.id === motivationTone)?.label || "Balanced"}
                showChevron
              />
            </button>
          </div>
        </motion.section>

        {/* Challenge Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-1">
            Challenge
          </h2>
          <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full"
            >
              <SettingsRow
                icon={RotateCcw}
                iconColor="text-orange-400"
                label="Reset Challenge"
                description="Start fresh from Day 1"
                showChevron
              />
            </button>
          </div>
        </motion.section>

        {/* Support Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-1">
            Support
          </h2>
          <div className="bg-card rounded-2xl border border-border/50 overflow-hidden divide-y divide-border/50">
            <button className="w-full">
              <SettingsRow
                icon={Shield}
                iconColor="text-muted-foreground"
                label="Privacy Policy"
                showChevron
              />
            </button>
            <button className="w-full">
              <SettingsRow
                icon={HelpCircle}
                iconColor="text-muted-foreground"
                label="Help & FAQ"
                showChevron
              />
            </button>
          </div>
        </motion.section>

        {/* Sign Out */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            onClick={() => { logout(); window.location.href = "/auth" }}
            className="w-full flex items-center justify-center gap-2 p-4 bg-card rounded-2xl border border-border/50 hover:bg-secondary/50 transition-colors"
          >
            <LogOut className="w-5 h-5 text-destructive" />
            <span className="text-destructive font-medium">Sign Out</span>
          </button>
        </motion.section>

        {/* Version */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-muted-foreground/60 pb-4"
        >
          75 Hard Tracker v1.0.0
        </motion.p>
      </div>

      {/* Tone Selector Modal */}
      <AnimatePresence>
        {showToneSelector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setShowToneSelector(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md"
            >
              <div className="bg-card rounded-t-3xl border-t border-border/50 shadow-2xl">
                <div className="flex justify-center pt-3 pb-2">
                  <div className="w-10 h-1 bg-muted-foreground/30 rounded-full" />
                </div>
                
                <div className="px-6 pb-10">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Coaching Tone</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Choose how you want to be motivated
                  </p>

                  <div className="space-y-3">
                    {motivationTones.map((tone) => {
                      const Icon = tone.icon
                      const isSelected = motivationTone === tone.id
                      
                      return (
                        <motion.button
                          key={tone.id}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setMotivationTone(tone.id)
                            setShowToneSelector(false)
                          }}
                          className={`
                            w-full flex items-center gap-4 p-4 rounded-xl border transition-all
                            ${isSelected 
                              ? "bg-accent/10 border-accent/50" 
                              : "bg-secondary/50 border-border/50 hover:bg-secondary"
                            }
                          `}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            isSelected ? "bg-accent/20" : "bg-muted"
                          }`}>
                            <Icon className={`w-5 h-5 ${tone.color}`} />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-medium text-foreground">{tone.label}</p>
                            <p className="text-sm text-muted-foreground">{tone.description}</p>
                          </div>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-6 h-6 rounded-full bg-accent flex items-center justify-center"
                            >
                              <Check className="w-4 h-4 text-accent-foreground" strokeWidth={3} />
                            </motion.div>
                          )}
                        </motion.button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center px-6"
            onClick={() => setShowResetConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-card rounded-3xl border border-border/50 shadow-2xl overflow-hidden"
            >
              <div className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center mx-auto mb-4">
                  <RotateCcw className="w-8 h-8 text-orange-400" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Reset Challenge?</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  This will erase all your progress and start you back at Day 1. This action cannot be undone.
                </p>
              </div>
              
              <div className="flex border-t border-border/50">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 py-4 text-foreground font-medium hover:bg-secondary/50 transition-colors"
                >
                  Cancel
                </button>
                <div className="w-px bg-border/50" />
                <button
                  onClick={handleReset}
                  className="flex-1 py-4 text-orange-400 font-medium hover:bg-orange-500/10 transition-colors"
                >
                  Reset
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}

// Settings Row Component
function SettingsRow({ 
  icon: Icon, 
  iconColor = "text-muted-foreground",
  label, 
  description,
  children,
  showChevron,
  disabled
}: { 
  icon: React.ElementType
  iconColor?: string
  label: string
  description?: string
  children?: React.ReactNode
  showChevron?: boolean
  disabled?: boolean
}) {
  return (
    <div className={`flex items-center gap-4 p-4 ${disabled ? "opacity-50" : ""}`}>
      <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
        <Icon className={`w-[18px] h-[18px] ${iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground text-[15px]">{label}</p>
        {description && (
          <p className="text-sm text-muted-foreground truncate">{description}</p>
        )}
      </div>
      {children}
      {showChevron && (
        <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
      )}
    </div>
  )
}

// Custom Toggle Component
function Toggle({ 
  checked, 
  onChange,
  disabled 
}: { 
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={`
        relative w-[52px] h-[32px] rounded-full transition-colors flex-shrink-0
        ${checked ? "bg-accent" : "bg-muted"}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      <motion.div
        className="absolute top-1 left-1 w-6 h-6 rounded-full bg-foreground shadow-md"
        animate={{ x: checked ? 20 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </motion.button>
  )
}
