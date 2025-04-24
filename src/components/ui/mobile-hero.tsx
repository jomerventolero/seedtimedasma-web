"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronDown, Menu } from "lucide-react"
import Link from "next/link"

export default function MobileHeroSectionLight() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [scrollY, setScrollY] = useState(0)

  const words = ["Making", "Jesus", "Known", "One", "Life", "at", "a", "Time"]

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)

    const wordInterval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length)
    }, 1000)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearInterval(wordInterval)
    }
  }, [])

  const parallaxOffset = scrollY * 0.3

  return (
    <div className="absolute top-56 z-40 min-h-[100svh] overflow-hidden text-gray-900 items-center sm:hidden block">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-emerald-200 to-teal-300"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 0.5 + 0.5,
              opacity: 0,
            }}
            animate={{
              y: [
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight - 100,
                Math.random() * window.innerHeight,
              ],
              opacity: [0, 0.15, 0],
              scale: [0.5, Math.random() + 0.5, 0.5],
            }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: Math.random() * 10 + 10,
              ease: "easeInOut",
            }}
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              filter: "blur(40px)",
            }}
          />
        ))}
      </div>

      {/* Content container */}
      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-between px-4 py-20">
        {/* Main content */}
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{ y: -parallaxOffset }}
            className="mb-4"
          >
            <motion.h1
              className="text-4xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              Seedtime & Harvest
              <br />
              <span className="bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                Church International
              </span>
            </motion.h1>
          </motion.div>

          {/* Animated tagline */}
          <motion.div
            className="relative h-12 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <div className="flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentWordIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute text-xl font-medium text-emerald-500"
                >
                  {words[currentWordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            className="mt-6 max-w-xs text-center text-sm text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            style={{ y: -parallaxOffset * 0.5 }}
          >
            Welcome home! At SHCI, we are a Christ-centered, Spirit-filled, and Bible-believing community in Dasmariñas,
            Cavite.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="mt-8 flex flex-col gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <Link
              href="https://www.facebook.com/SHCIFAMILY"
              target="_blank"
              className="w-64 rounded-full bg-gradient-to-r from-pink-500 to-orange-600 px-6 py-3 font-medium text-white shadow-md transition-all hover:shadow-lg"
            >
              Join Us on Sunday
            </Link>
          </motion.div>
        </div>
      </div>
      
    </div>
  )
}
