"use client"

import { useEffect } from "react"
import { motion } from "motion/react"
import Link from "next/link"
import { Home, ArrowLeft, MapPin } from "lucide-react"
import { useIsMounted } from "@/hooks/useIsMounted"

export default function Custom404() {
  const isMounted = useIsMounted()

  // Scroll to top on load
  useEffect(() => {
    if (isMounted) {
      window.scrollTo(0, 0)
    }
  }, [isMounted])

  if (!isMounted) {
    return null // or a loading state
  }

  return (
    <div suppressHydrationWarning className="relative min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Decorative elements - wheat/harvest themed */}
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
              className="h-full w-auto text-amber-700"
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
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white"
            >
              <path
                d="M12 9v4M12 17h.01M8.99 4.99C9.96 4.03 11.28 3.5 12.67 3.5c2.76 0 5 2.24 5 5 0 1.46-.63 2.77-1.63 3.67m-2.7 2.83H6c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-2c0-1.1-.9-2-2-2h-3.33"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </motion.div>

        <motion.h1
          className="mb-2 text-4xl font-bold text-gray-900 md:text-6xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {"Page Not Found".split("").map((char, index) => (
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
          className="relative mb-8 text-[120px] font-bold leading-none tracking-tighter text-amber-600 md:text-[180px]"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="relative z-10 block"
          >
            404
          </motion.span>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute bottom-[15%] left-0 right-0 z-0 h-[8px] bg-amber-200"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-8 max-w-md text-lg text-gray-600"
        >
          We couldn&lsquo;t find the page you&lsquo;re looking for. The path may have changed or the page may no longer exist.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#d97706" }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 font-medium text-white shadow-md transition-colors"
            >
              <Home className="h-4 w-4" />
              Return Home
            </motion.button>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="group flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 shadow-sm transition-all hover:border-amber-300 hover:text-amber-600"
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
                className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-amber-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-amber-600"
                  >
                    <path
                      d="M4 19V5a2 2 0 012-2h13.4a.6.6 0 01.6.6v13.114M4 19c0 .932 0 1.398.152 1.765a2 2 0 001.083 1.083C5.602 22 6.068 22 7 22h11.4a.6.6 0 00.6-.6V17.2M4 19h16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium">Service Times</span>
              </motion.div>
            </Link>

            <Link href="/events">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-amber-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-amber-600"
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
                <span className="text-sm font-medium">Events</span>
              </motion.div>
            </Link>

            <Link href="/about">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-amber-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-amber-600"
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
                className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-amber-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                  <MapPin className="h-5 w-5 text-amber-600" />
                </div>
                <span className="text-sm font-medium">Find Us</span>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="relative z-10 mt-auto border-t border-gray-200 bg-white py-6"
      >
        <div className="container mx-auto flex flex-col items-center justify-between px-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Seedtime Harvest Church. All rights reserved.
          </p>
          <div className="mt-4 flex items-center gap-4 sm:mt-0">
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-amber-600">
              Privacy Policy
            </Link>
            <Link href="/connect" className="text-sm text-gray-500 hover:text-amber-600">
              Contact
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
