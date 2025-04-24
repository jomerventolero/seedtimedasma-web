"use client"

import { useEffect } from "react"
import { motion } from "motion/react"
import Link from "next/link"
import { Home, ArrowLeft, Construction } from "lucide-react"
import { useIsMounted } from "@/hooks/useIsMounted"
import { Skeleton } from "./skeleton"

export default function UnderDevelopmentPage() {
  const isMounted = useIsMounted()

  // Scroll to top on load
  useEffect(() => {
    if (isMounted) {
      window.scrollTo(0, 0)
    }
  }, [isMounted])

  // Loading skeleton state
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-4">
        <div className="container mx-auto flex min-h-screen flex-col items-center justify-center space-y-8">
          {/* Icon skeleton */}
          <Skeleton className="h-16 w-16 rounded-full" />
          
          {/* Title skeleton */}
          <div className="space-y-4 text-center">
            <Skeleton className="mx-auto h-8 w-64" />
            <Skeleton className="mx-auto h-24 w-96" />
          </div>

          {/* Description skeleton */}
          <Skeleton className="h-6 w-full max-w-md" />

          {/* Buttons skeleton */}
          <div className="flex space-x-4">
            <Skeleton className="h-12 w-32" />
            <Skeleton className="h-12 w-32" />
          </div>

          {/* Navigation cards skeleton */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-24 w-full sm:w-48" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div suppressHydrationWarning className="relative min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Decorative elements - construction themed */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 0.1,
              y: 0,
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{
              y: { duration: 0.8, delay: i * 0.1 },
              rotate: {
                repeat: Number.POSITIVE_INFINITY,
                duration: 10 + i * 2,
                ease: "easeInOut",
              },
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              height: `${Math.random() * 100 + 100}px`,
              filter: "blur(0.5px)",
            }}
          >
            <svg
              viewBox="0 0 24 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-auto text-blue-700"
            >
              <path d="M12 100V30M12 30C12 30 12 10 0 0M12 30C12 30 12 10 24 0" stroke="currentColor" strokeWidth="2" />
              <path d="M12 60C12 60 8 50 4 48M12 60C12 60 16 50 20 48" stroke="currentColor" strokeWidth="1.5" />
              <path d="M12 45C12 45 9 38 6 36M12 45C12 45 15 38 18 36" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="container relative z-10 mx-auto flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg">
            <Construction className="h-8 w-8 text-white" />
          </div>
        </motion.div>

        <motion.h1
          className="mb-2 text-4xl font-bold text-gray-900 md:text-6xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {"Under Development".split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.3 + index * 0.03,
                ease: "easeOut",
              }}
              className="inline-block"
            >
              {char === " " ? <span>&nbsp;</span> : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative mb-8 text-[80px] font-bold leading-none tracking-tighter text-blue-600 md:text-[120px]"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="relative z-10 block"
          >
            Coming Soon
          </motion.span>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute bottom-[15%] left-0 right-0 z-0 h-[8px] bg-blue-200"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-8 max-w-md text-lg text-gray-600"
        >
          We&lsquo;re working hard to bring you an amazing experience. Please check back soon!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#2563eb" }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-medium text-white shadow-md transition-colors"
            >
              <Home className="h-4 w-4" />
              Return Home
            </motion.button>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="group flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 shadow-sm transition-all hover:border-blue-300 hover:text-blue-600"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Go Back
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-12 flex flex-col items-center gap-6"
        >
          <p className="text-sm text-gray-500">Looking for something specific?</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-blue-600"
                  >
                    <path
                      d="M4 19V5a2 2 0 012-2h13.4a.6.6 0 01.6.6v13.114M4 19c0 .932 0 1.398.152 1.765a2 2 0 001.083 1.083C5.602 22 6.068 22 7 22h11.4a.6.6 0 00.6-.6V17.2M4 19h16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium">Main Page</span>
              </motion.div>
            </Link>

            <Link href="/about">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-blue-600"
                  >
                    <path
                      d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 16v.01M12 8v4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium">About Us</span>
              </motion.div>
            </Link>

            <Link href="/connect">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-blue-600"
                  >
                    <path
                      d="M8 2v3M16 2v3M3.5 9.09h17M21 8.5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium">Contact</span>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>

    </div>
  )
}