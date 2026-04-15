"use client"

import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from "recharts"

interface WeeklyChartProps {
  data: {
    day: number
    date: string
    completed: number
    total: number
    pct: number
  }[]
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  if (data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-sm text-muted-foreground">
        Complete your first day to see progress
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 p-5"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Daily Completion
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Tasks completed per day
            </p>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-light text-accent">
              {data.length > 0
                ? Math.round(data.reduce((s, d) => s + d.pct, 0) / data.length)
                : 0}
            </span>
            <span className="text-xs text-muted-foreground">% avg</span>
          </div>
        </div>

        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barCategoryGap="20%">
              <XAxis
                dataKey="day"
                tickFormatter={(v) => `D${v}`}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
                width={35}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "var(--foreground)",
                }}
                formatter={(value: number) => [`${value}%`, "Completion"]}
                labelFormatter={(label) => `Day ${label}`}
              />
              <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      entry.pct === 100
                        ? "oklch(0.75 0.18 85)"
                        : entry.pct > 0
                          ? "oklch(0.55 0.1 85)"
                          : "var(--border)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Consistency score */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
          <span className="text-xs text-muted-foreground">Consistency</span>
          <div className="flex gap-1">
            {data.map((d, i) => (
              <div
                key={i}
                className={`w-5 h-5 rounded-md flex items-center justify-center text-[8px] font-bold ${
                  d.pct === 100
                    ? "bg-accent text-accent-foreground"
                    : d.pct > 0
                      ? "bg-accent/30 text-accent"
                      : "bg-secondary text-muted-foreground/30"
                }`}
              >
                {d.pct === 100 ? "✓" : d.day}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
