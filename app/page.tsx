"use client"

import { useEffect, useState } from "react"
import ScheduleDisplay from "@/components/schedule-display"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <ScheduleDisplay />
    </main>
  )
}
