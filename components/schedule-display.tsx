"use client"

import { useEffect, useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, Calendar, Maximize2, Minimize2 } from "lucide-react"
import Image from "next/image"

interface ScheduleItem {
  id: number
  startTime: string
  endTime: string
  label: string
}

const SCHEDULE_DATA: ScheduleItem[] = [
  { id: 1, startTime: "08:30", endTime: "09:00", label: "Qabul vaqti" },
  { id: 2, startTime: "09:00", endTime: "09:45", label: "1-dars" },
  { id: 3, startTime: "09:45", endTime: "10:05", label: "Nonushta" },
  { id: 4, startTime: "10:05", endTime: "10:50", label: "2-dars" },
  { id: 5, startTime: "10:50", endTime: "10:55", label: "Tanaffus" },
  { id: 6, startTime: "10:55", endTime: "11:40", label: "3-dars" },
  { id: 7, startTime: "11:40", endTime: "11:45", label: "Tanaffus" },
  { id: 8, startTime: "11:45", endTime: "12:30", label: "4-dars" },
  { id: 9, startTime: "12:30", endTime: "13:25", label: "Tushlik" },
  { id: 10, startTime: "13:25", endTime: "14:10", label: "5-dars" },
  { id: 11, startTime: "14:10", endTime: "14:15", label: "Tanaffus" },
  { id: 12, startTime: "14:15", endTime: "15:00", label: "6-dars" },
  { id: 13, startTime: "15:00", endTime: "15:25", label: "Tolma choy" },
  { id: 14, startTime: "15:25", endTime: "16:10", label: "Practicum" },
  { id: 15, startTime: "16:10", endTime: "16:15", label: "Tanaffus" },
  { id: 16, startTime: "16:15", endTime: "17:00", label: "Qo‘shimcha darslar" },
]


function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}

function getCurrentScheduleItem(currentMinutes: number): {
  current: ScheduleItem | null
  next: ScheduleItem | null
} {
  let current = null
  let next = null

  for (const item of SCHEDULE_DATA) {
    const startMin = timeToMinutes(item.startTime)
    const endMin = timeToMinutes(item.endTime)

    if (currentMinutes >= startMin && currentMinutes < endMin) current = item
    if (startMin > currentMinutes && !next) next = item
  }

  return { current, next }
}

export default function ScheduleDisplay() {
  const [currentTime, setCurrentTime] = useState("")
  const [currentDate, setCurrentDate] = useState("")
  const [current, setCurrent] = useState<ScheduleItem | null>(null)
  const [next, setNext] = useState<ScheduleItem | null>(null)
  const [isLessonTime, setIsLessonTime] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const h = String(now.getHours()).padStart(2, "0")
      const m = String(now.getMinutes()).padStart(2, "0")
      setCurrentTime(`${h}:${m}`)

      const d = String(now.getDate()).padStart(2, "0")
      const mo = String(now.getMonth() + 1).padStart(2, "0")
      const y = now.getFullYear()
      setCurrentDate(`${d}.${mo}.${y}`)

      const { current: c, next: n } = getCurrentScheduleItem(now.getHours() * 60 + now.getMinutes())
      setCurrent(c)
      setNext(n)
      setIsLessonTime(!!c)
    }

    update()
    const interval = setInterval(update, 30000)
    return () => clearInterval(interval)
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen()
      setIsFullscreen(true)
    } else if (document.fullscreenElement) {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <motion.div
      ref={containerRef}
      className="h-screen flex flex-col p-6 gap-8 bg-green-50 transition-all duration-700"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      onDoubleClick={toggleFullscreen}
    >
      {/* HEADER */}
      <header className="flex justify-between items-center">
        <div>
          
          <h1 className="font-bold text-green-600 text-[clamp(2rem,6vw,5rem)]">
            Union School</h1>
          <p className="text-[clamp(1rem,2vw,2rem)] text-green-700 mt-2">Maktab jadvali</p>
        </div>

        <div className="flex gap-10 items-center">
          <div className="flex items-center gap-4">
            <Calendar className="w-[clamp(24px,3vw,48px)] h-[clamp(24px,3vw,48px)] text-green-600" />
            <div>
              <p className="text-2xl text-green-600">Bugun</p>
              <p className="text-4xl font-semibold text-green-600">{currentDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Clock className="w-[clamp(24px,3vw,48px)] h-[clamp(24px,3vw,48px)] text-green-600" />
            <div>
              <p className="text-2xl text-green-600">Vaqt</p>
              <p className="text-7xl font-bold text-green-600 font-mono">{currentTime}</p>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition"
            onClick={toggleFullscreen}
            title={isFullscreen ? "Chiqish" : "Full screen"}
          >
            {isFullscreen ? <Minimize2 /> : <Maximize2 />}
          </motion.button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex gap-8 min-h-0">
        {/* CURRENT */}
        <AnimatePresence mode="wait">
          {isLessonTime && current ? (
            <motion.div
              key="lesson"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="flex-1 bg-gradient-to-br from-green-500 to-green-800 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden group cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              {/* pulsating bg */}
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-white rounded-3xl"
              />
              <div className="relative z-10 flex flex-col justify-center h-full gap-10">
                <p className="text-[clamp(2rem,4vw,4rem)] font-bold opacity-90">Hozir davom etmoqda</p>
                <h2 className="text-[clamp(2rem,6vw,8rem)] font-bold">{current.label}</h2>

                <div className="flex gap-16 text-[clamp(1.5rem,3vw,3rem)]">
                  <div>
                    <p className="opacity-75 mb-2">Boshlanish</p>
                    <p className="font-semibold">{current.startTime}</p>
                  </div>
                  <div>
                    <p className="opacity-75 mb-2">Tugash</p>
                    <p className="font-semibold">{current.endTime}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="no-lesson"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="flex-1 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-12 flex items-center justify-center shadow-lg"
            >
              <div className="text-center">
                <p className="text-[clamp(2rem,4vw,4rem)] font-bold text-gray-700">Darslar tugagan</p>
                <p className="text-[clamp(1rem,2vw,2rem)] text-gray-600 mt-4">Ertaga uchrashamiz!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* NEXT + LIST */}
        <div className="w-[clamp(20rem,25vw,30rem)] flex flex-col gap-6 min-h-0">
          {next && (
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200"
            >
              <p className="text-xl text-gray-600 mb-2">Keyingi dars</p>
              <p className="text-3xl font-bold text-green-600 mb-2">{next.label}</p>
              <p className="text-xl text-gray-700">{next.startTime} da boshlanadi</p>
            </motion.div>
          )}

          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg flex-1 overflow-y-auto min-h-0"
          >
            <h3 className="text-xl font-bold text-green-900 mb-4">Bugungi jadval</h3>
            <div className="space-y-3">
              {SCHEDULE_DATA.map((item) => {
                const isCurrent = current?.id === item.id
                return (
                  <motion.div
                    key={item.id}
                    animate={isCurrent ? { scale: 1.05, x: 5 } : { scale: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`p-4 rounded-lg transition-all ${isCurrent
                      ? "bg-green-100 border-2 border-green-500 shadow-md"
                      : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
                      }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-900">{item.label}</span>
                      <span className="text-sm text-gray-600">
                        {item.startTime} - {item.endTime}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
