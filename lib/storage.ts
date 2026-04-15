// lib/storage.ts
// Core data layer for 75 Hard Tracker — all localStorage logic lives here.

// ─── Types ──────────────────────────────────────────────────────────────────

export type TaskIcon = "workout" | "read" | "water" | "diet" | "photo" | "custom"

/** Extended detail data per task type */
export interface TaskDetails {
  // Workout
  workoutType?: "Push" | "Pull" | "Legs" | "Cardio" | "Other"
  exercises?: string
  weights?: string
  // Water
  liters?: number
  // Reading
  bookName?: string
  pagesRead?: number
  // Diet
  dietNotes?: string
  // Photo — base64 data URL stored in a separate key to avoid bloating main state
  photoKey?: string
}

export interface Task {
  id: string
  icon: TaskIcon
  title: string
  subtitle: string
  completed: boolean
  isCustom?: boolean
  details?: TaskDetails
}

export interface DayRecord {
  day: number
  date: string // YYYY-MM-DD
  tasks: Task[]
  completed: boolean
}

export interface ChallengeState {
  currentDay: number
  startDate: string
  days: DayRecord[]
  isActive: boolean
  customTasks?: Task[] // user-added tasks template
}

// ─── Storage Keys ───────────────────────────────────────────────────────────

const STORAGE_KEY = "75hard_challenge"
const THEME_KEY = "75hard_theme"
const PHOTO_PREFIX = "75hard_photo_"

// ─── Default Tasks ──────────────────────────────────────────────────────────

export const DEFAULT_TASKS: Task[] = [
  { id: "workout-1", icon: "workout", title: "Outdoor Workout", subtitle: "45 minutes minimum", completed: false },
  { id: "workout-2", icon: "workout", title: "Second Workout", subtitle: "45 minutes, any type", completed: false },
  { id: "read", icon: "read", title: "Read 10 Pages", subtitle: "Non-fiction only", completed: false },
  { id: "water", icon: "water", title: "Drink Water", subtitle: "One gallon / 3.8 liters", completed: false },
  { id: "diet", icon: "diet", title: "Follow Diet", subtitle: "No alcohol or cheat meals", completed: false },
  { id: "photo", icon: "photo", title: "Progress Photo", subtitle: "Document your journey", completed: false },
]

// ─── Helpers ────────────────────────────────────────────────────────────────

export function getTodayStr(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`
}

export function daysBetween(dateA: string, dateB: string): number {
  const a = new Date(dateA + "T00:00:00")
  const b = new Date(dateB + "T00:00:00")
  return Math.floor((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24))
}

function freshTasks(customTasks?: Task[]): Task[] {
  const base = DEFAULT_TASKS.map((t) => ({ ...t, completed: false, details: {} }))
  const custom = (customTasks ?? []).map((t) => ({ ...t, completed: false, details: {} }))
  return [...base, ...custom]
}

// ─── Core CRUD ──────────────────────────────────────────────────────────────

export function loadChallenge(): ChallengeState | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as ChallengeState
  } catch {
    return null
  }
}

export function saveChallenge(state: ChallengeState): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function resetChallenge(): void {
  if (typeof window === "undefined") return
  // Clear main state
  localStorage.removeItem(STORAGE_KEY)
  // Clear all stored photos
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i)
    if (key?.startsWith(PHOTO_PREFIX)) localStorage.removeItem(key)
  }
}

// ─── Theme ──────────────────────────────────────────────────────────────────

export function loadTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark"
  return (localStorage.getItem(THEME_KEY) as "light" | "dark") ?? "dark"
}

export function saveTheme(theme: "light" | "dark"): void {
  if (typeof window === "undefined") return
  localStorage.setItem(THEME_KEY, theme)
}

// ─── Profile ────────────────────────────────────────────────────────────────

const PROFILE_KEY = "75hard_profile_name"

export function loadProfileName(): string {
  if (typeof window === "undefined") return ""
  return localStorage.getItem(PROFILE_KEY) ?? ""
}

export function saveProfileName(name: string): void {
  if (typeof window === "undefined") return
  localStorage.setItem(PROFILE_KEY, name)
}

// ─── Auth (localStorage-based — no backend) ────────────────────────────────

const AUTH_USERS_KEY = "75hard_users"
const AUTH_SESSION_KEY = "75hard_session"

export interface UserAccount {
  email: string
  password: string // In a real app this would be hashed — this is local-only
  name: string
  createdAt: string
}

export interface AuthSession {
  email: string
  name: string
  loggedInAt: string
}

function loadUsers(): UserAccount[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(AUTH_USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function saveUsers(users: UserAccount[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users))
}

export function signup(email: string, password: string, name: string): { ok: boolean; error?: string } {
  const users = loadUsers()
  const normalizedEmail = email.trim().toLowerCase()

  if (users.find((u) => u.email === normalizedEmail)) {
    return { ok: false, error: "An account with this email already exists" }
  }
  if (password.length < 6) {
    return { ok: false, error: "Password must be at least 6 characters" }
  }

  users.push({
    email: normalizedEmail,
    password,
    name: name.trim(),
    createdAt: new Date().toISOString(),
  })
  saveUsers(users)

  // Auto-login after signup
  const session: AuthSession = {
    email: normalizedEmail,
    name: name.trim(),
    loggedInAt: new Date().toISOString(),
  }
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session))
  saveProfileName(name.trim())

  return { ok: true }
}

export function login(email: string, password: string): { ok: boolean; error?: string } {
  const users = loadUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const user = users.find((u) => u.email === normalizedEmail)

  if (!user) return { ok: false, error: "No account found with this email" }
  if (user.password !== password) return { ok: false, error: "Incorrect password" }

  const session: AuthSession = {
    email: user.email,
    name: user.name,
    loggedInAt: new Date().toISOString(),
  }
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session))
  saveProfileName(user.name)

  return { ok: true }
}

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

export function logout(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(AUTH_SESSION_KEY)
}

export function isLoggedIn(): boolean {
  return getSession() !== null
}

// ─── Photo Storage (separate keys to avoid bloating main state) ─────────────

export function savePhoto(dayNumber: number, base64: string): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(`${PHOTO_PREFIX}${dayNumber}`, base64)
  } catch {
    // localStorage full — silently fail
  }
}

export function loadPhoto(dayNumber: number): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(`${PHOTO_PREFIX}${dayNumber}`)
}

// ─── State Machine ──────────────────────────────────────────────────────────

export function initChallenge(): ChallengeState {
  const saved = loadChallenge()
  const today = getTodayStr()

  if (!saved || !saved.isActive) {
    const state = createFreshChallenge(today)
    saveChallenge(state)
    return state
  }

  const daysSinceStart = daysBetween(saved.startDate, today)
  const expectedDay = daysSinceStart + 1

  if (saved.currentDay > 75) return saved

  if (expectedDay === saved.currentDay) return saved

  if (expectedDay === saved.currentDay + 1) {
    const yesterdayRecord = saved.days.find((d) => d.day === saved.currentDay)
    if (yesterdayRecord?.completed) {
      const newDay = saved.currentDay + 1
      if (newDay > 75) {
        saved.currentDay = 76
        saveChallenge(saved)
        return saved
      }
      saved.days.push({
        day: newDay,
        date: today,
        tasks: freshTasks(saved.customTasks),
        completed: false,
      })
      saved.currentDay = newDay
      saveChallenge(saved)
      return saved
    }
  }

  // Missed a day → reset
  const freshState = createFreshChallenge(today, saved.customTasks)
  saveChallenge(freshState)
  return freshState
}

function createFreshChallenge(today: string, customTasks?: Task[]): ChallengeState {
  return {
    currentDay: 1,
    startDate: today,
    isActive: true,
    customTasks: customTasks ?? [],
    days: [{ day: 1, date: today, tasks: freshTasks(customTasks), completed: false }],
  }
}

// ─── Task Toggle ────────────────────────────────────────────────────────────

export function toggleTaskInState(state: ChallengeState, taskId: string): ChallengeState {
  const updated = { ...state, days: [...state.days] }
  const dayIndex = updated.days.findIndex((d) => d.day === state.currentDay)
  if (dayIndex === -1) return state

  const dayRecord = { ...updated.days[dayIndex] }
  dayRecord.tasks = dayRecord.tasks.map((t) =>
    t.id === taskId ? { ...t, completed: !t.completed } : t
  )
  dayRecord.completed = dayRecord.tasks.every((t) => t.completed)
  updated.days[dayIndex] = dayRecord

  saveChallenge(updated)
  return updated
}

// ─── Task Details Update ────────────────────────────────────────────────────

export function updateTaskDetails(
  state: ChallengeState,
  taskId: string,
  details: Partial<TaskDetails>
): ChallengeState {
  const updated = { ...state, days: [...state.days] }
  const dayIndex = updated.days.findIndex((d) => d.day === state.currentDay)
  if (dayIndex === -1) return state

  const dayRecord = { ...updated.days[dayIndex] }
  dayRecord.tasks = dayRecord.tasks.map((t) =>
    t.id === taskId ? { ...t, details: { ...(t.details ?? {}), ...details } } : t
  )
  updated.days[dayIndex] = dayRecord

  saveChallenge(updated)
  return updated
}

// ─── Custom Tasks CRUD ──────────────────────────────────────────────────────

export function addCustomTask(
  state: ChallengeState,
  title: string,
  subtitle: string
): ChallengeState {
  const id = `custom-${Date.now()}`
  const newTask: Task = {
    id,
    icon: "custom",
    title,
    subtitle,
    completed: false,
    isCustom: true,
  }

  const updated = { ...state }
  updated.customTasks = [...(updated.customTasks ?? []), newTask]

  // Add to current day's task list
  const dayIndex = updated.days.findIndex((d) => d.day === state.currentDay)
  if (dayIndex !== -1) {
    const dayRecord = { ...updated.days[dayIndex] }
    dayRecord.tasks = [...dayRecord.tasks, { ...newTask, completed: false, details: {} }]
    dayRecord.completed = dayRecord.tasks.every((t) => t.completed)
    updated.days = [...updated.days]
    updated.days[dayIndex] = dayRecord
  }

  saveChallenge(updated)
  return updated
}

export function editCustomTask(
  state: ChallengeState,
  taskId: string,
  title: string,
  subtitle: string
): ChallengeState {
  const updated = { ...state }

  // Update template
  updated.customTasks = (updated.customTasks ?? []).map((t) =>
    t.id === taskId ? { ...t, title, subtitle } : t
  )

  // Update current day
  const dayIndex = updated.days.findIndex((d) => d.day === state.currentDay)
  if (dayIndex !== -1) {
    const dayRecord = { ...updated.days[dayIndex] }
    dayRecord.tasks = dayRecord.tasks.map((t) =>
      t.id === taskId ? { ...t, title, subtitle } : t
    )
    updated.days = [...updated.days]
    updated.days[dayIndex] = dayRecord
  }

  saveChallenge(updated)
  return updated
}

export function deleteCustomTask(state: ChallengeState, taskId: string): ChallengeState {
  const updated = { ...state }

  updated.customTasks = (updated.customTasks ?? []).filter((t) => t.id !== taskId)

  // Remove from current day
  const dayIndex = updated.days.findIndex((d) => d.day === state.currentDay)
  if (dayIndex !== -1) {
    const dayRecord = { ...updated.days[dayIndex] }
    dayRecord.tasks = dayRecord.tasks.filter((t) => t.id !== taskId)
    dayRecord.completed = dayRecord.tasks.length > 0 && dayRecord.tasks.every((t) => t.completed)
    updated.days = [...updated.days]
    updated.days[dayIndex] = dayRecord
  }

  saveChallenge(updated)
  return updated
}

// ─── Stats ──────────────────────────────────────────────────────────────────

export function getCompletedDaysCount(state: ChallengeState): number {
  return state.days.filter((d) => d.completed).length
}

export function getCurrentStreak(state: ChallengeState): number {
  let streak = 0
  for (let i = state.days.length - 1; i >= 0; i--) {
    if (state.days[i].completed) streak++
    else break
  }
  return streak
}

export function getLongestStreak(state: ChallengeState): number {
  let longest = 0, current = 0
  for (const day of state.days) {
    if (day.completed) { current++; longest = Math.max(longest, current) }
    else current = 0
  }
  return longest
}

/** Get last N days of data for the weekly chart */
export function getWeeklyChartData(state: ChallengeState, n = 7) {
  const days = state.days.slice(-n)
  return days.map((d) => ({
    day: d.day,
    date: d.date,
    completed: d.tasks.filter((t) => t.completed).length,
    total: d.tasks.length,
    pct: d.tasks.length > 0 ? Math.round((d.tasks.filter((t) => t.completed).length / d.tasks.length) * 100) : 0,
  }))
}
