"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, ArrowRight, Flame, ChevronLeft } from "lucide-react"
import { signup, login, isLoggedIn } from "@/lib/storage"

type AuthMode = "welcome" | "login" | "signup"

export default function AuthPage() {
  const router = useRouter()
  const [mode, setMode] = useState<AuthMode>("welcome")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (isLoggedIn()) {
      router.replace("/dashboard")
    } else {
      setCheckingSession(false)
    }
  }, [router])

  const clearForm = () => {
    setName("")
    setEmail("")
    setPassword("")
    setError("")
  }

  const handleSubmit = async () => {
    setError("")
    setLoading(true)

    // Tiny delay for feel
    await new Promise((r) => setTimeout(r, 400))

    if (mode === "signup") {
      if (!name.trim()) { setError("Please enter your name"); setLoading(false); return }
      if (!email.trim()) { setError("Please enter your email"); setLoading(false); return }
      if (!email.includes("@")) { setError("Please enter a valid email"); setLoading(false); return }

      const result = signup(email, password, name)
      if (!result.ok) { setError(result.error ?? "Signup failed"); setLoading(false); return }
    } else {
      if (!email.trim()) { setError("Please enter your email"); setLoading(false); return }

      const result = login(email, password)
      if (!result.ok) { setError(result.error ?? "Login failed"); setLoading(false); return }
    }

    router.replace("/dashboard")
  }

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Flame className="w-8 h-8 text-accent animate-pulse" />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* ── Ambient backgrounds ──────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px]"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.18 85 / 0.12) 0%, transparent 55%)",
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.12, 0.18, 0.12] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px]"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.15 50 / 0.08) 0%, transparent 60%)",
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="relative max-w-md mx-auto px-6 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {/* ════════════════════════════════════════════════════════════════ */}
          {/* WELCOME SCREEN                                                  */}
          {/* ════════════════════════════════════════════════════════════════ */}
          {mode === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="flex-1 flex flex-col justify-between py-20"
            >
              {/* Logo + Branding */}
              <div className="flex-1 flex flex-col items-center justify-center">
                {/* Animated logo mark */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  className="relative mb-8"
                >
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center shadow-2xl shadow-accent/20">
                    <div className="text-center">
                      <span className="text-3xl font-black text-accent-foreground leading-none block">
                        75
                      </span>
                      <span className="text-[10px] font-bold text-accent-foreground/80 tracking-[0.3em] uppercase">
                        Hard
                      </span>
                    </div>
                  </div>
                  {/* Glow */}
                  <div
                    className="absolute inset-0 rounded-3xl opacity-40 blur-2xl"
                    style={{ background: "oklch(0.75 0.18 85)" }}
                  />
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-4xl font-light tracking-tight text-foreground text-center mb-3"
                >
                  Build <span className="font-bold">Mental</span>
                  <br />
                  Toughness
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  className="text-muted-foreground text-center text-base max-w-[280px] font-light leading-relaxed"
                >
                  75 days. No shortcuts. No excuses.
                  <br />
                  Track every task, every day.
                </motion.p>

                {/* Feature pills */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="flex flex-wrap justify-center gap-2 mt-8"
                >
                  {["2 Workouts", "Read 10 Pages", "1 Gallon Water", "Strict Diet", "Progress Photo"].map(
                    (feat, i) => (
                      <motion.span
                        key={feat}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7 + i * 0.06, duration: 0.3 }}
                        className="px-3 py-1.5 rounded-full bg-secondary/80 text-xs text-muted-foreground font-medium"
                      >
                        {feat}
                      </motion.span>
                    )
                  )}
                </motion.div>
              </div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="space-y-3"
              >
                <button
                  onClick={() => { clearForm(); setMode("signup") }}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-accent text-accent-foreground font-semibold text-base transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => { clearForm(); setMode("login") }}
                  className="w-full py-4 rounded-2xl bg-secondary/60 text-foreground font-medium text-base transition-all hover:bg-secondary active:scale-[0.98]"
                >
                  I already have an account
                </button>
              </motion.div>
            </motion.div>
          )}

          {/* ════════════════════════════════════════════════════════════════ */}
          {/* LOGIN / SIGNUP FORM                                             */}
          {/* ════════════════════════════════════════════════════════════════ */}
          {(mode === "login" || mode === "signup") && (
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col py-16"
            >
              {/* Back button */}
              <button
                onClick={() => { setMode("welcome"); setError("") }}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mb-10 self-start"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Back</span>
              </button>

              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="mb-10"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-5">
                  <Flame className="w-7 h-7 text-accent" />
                </div>
                <h2 className="text-3xl font-light tracking-tight text-foreground mb-2">
                  {mode === "signup" ? (
                    <>
                      Create your
                      <br />
                      <span className="font-bold">account</span>
                    </>
                  ) : (
                    <>
                      Welcome
                      <br />
                      <span className="font-bold">back</span>
                    </>
                  )}
                </h2>
                <p className="text-muted-foreground text-sm font-light">
                  {mode === "signup"
                    ? "Start your 75 Hard journey today"
                    : "Pick up where you left off"}
                </p>
              </motion.div>

              {/* Form */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="space-y-4 flex-1"
              >
                {/* Name (signup only) */}
                {mode === "signup" && (
                  <div>
                    <label className="text-xs text-muted-foreground font-medium mb-1.5 block uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Thrishul"
                      className="w-full bg-secondary/50 border border-border/50 rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted-foreground/40 text-base focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all"
                    />
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="text-xs text-muted-foreground font-medium mb-1.5 block uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-secondary/50 border border-border/50 rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted-foreground/40 text-base focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="text-xs text-muted-foreground font-medium mb-1.5 block uppercase tracking-wider">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === "signup" ? "Min 6 characters" : "Enter password"}
                      onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                      className="w-full bg-secondary/50 border border-border/50 rounded-xl px-4 py-3.5 pr-12 text-foreground placeholder:text-muted-foreground/40 text-base focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-sm text-destructive font-medium"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Submit */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="space-y-4 mt-8"
              >
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-accent text-accent-foreground font-semibold text-base transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
                >
                  {loading ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                  ) : (
                    <>
                      {mode === "signup" ? "Create Account" : "Log In"}
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-muted-foreground">
                  {mode === "signup" ? (
                    <>
                      Already have an account?{" "}
                      <button
                        onClick={() => { clearForm(); setMode("login") }}
                        className="text-accent font-medium hover:underline"
                      >
                        Log in
                      </button>
                    </>
                  ) : (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        onClick={() => { clearForm(); setMode("signup") }}
                        className="text-accent font-medium hover:underline"
                      >
                        Sign up
                      </button>
                    </>
                  )}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
