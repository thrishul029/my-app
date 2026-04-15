"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { isLoggedIn } from "@/lib/storage"
import { Flame } from "lucide-react"
import { motion } from "framer-motion"

export default function RootPage() {
  const router = useRouter()

  useEffect(() => {
    // Check session and redirect
    if (isLoggedIn()) {
      router.replace("/dashboard")
    } else {
      router.replace("/auth")
    }
  }, [router])

  // Brief loading state while redirecting
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center"
      >
        <Flame className="w-8 h-8 text-accent" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm text-muted-foreground"
      >
        Loading...
      </motion.p>
    </div>
  )
}
