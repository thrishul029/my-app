"use client"

import { motion } from "framer-motion"
import { Home, TrendingUp, Settings } from "lucide-react"
import Link from "next/link"

interface BottomNavProps {
  activeTab: string
  onTabChange?: (tab: string) => void
}

const tabs = [
  { id: "home", icon: Home, label: "Home", href: "/dashboard" },
  { id: "progress", icon: TrendingUp, label: "Progress", href: "/progress" },
  { id: "settings", icon: Settings, label: "Settings", href: "/settings" },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-0 left-0 right-0 z-50"
    >
      {/* Gradient fade for seamless blend */}
      <div className="absolute inset-0 -top-20 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none" />
      
      <div className="relative mx-auto max-w-md px-6 pb-8 pt-4">
        <div className="flex items-center justify-around bg-card/60 backdrop-blur-2xl rounded-3xl p-2 ring-1 ring-border/30 shadow-lg shadow-black/10">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => onTabChange?.(tab.id)}
                className="relative flex flex-col items-center gap-1 px-8 py-2.5 rounded-2xl transition-colors"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-secondary rounded-2xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                
                <motion.div 
                  className="relative z-10"
                  animate={{ 
                    scale: isActive ? 1 : 0.95,
                    y: isActive ? -1 : 0
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Icon 
                    className={`w-[22px] h-[22px] transition-colors duration-300 ${
                      isActive ? "text-accent" : "text-muted-foreground"
                    }`}
                    strokeWidth={isActive ? 2.25 : 1.75}
                  />
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 -z-10"
                      style={{ 
                        background: "oklch(0.75 0.18 85)",
                        filter: "blur(10px)",
                        opacity: 0.4
                      }}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 0.4, scale: 1.5 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.div>
                
                <motion.span 
                  className={`relative z-10 text-[10px] font-semibold tracking-wide uppercase transition-colors duration-300 ${
                    isActive ? "text-foreground" : "text-muted-foreground/70"
                  }`}
                  animate={{ opacity: isActive ? 1 : 0.7 }}
                >
                  {tab.label}
                </motion.span>
              </Link>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}
