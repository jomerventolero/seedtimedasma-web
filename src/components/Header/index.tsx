"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X, Info, Calendar, Users, Heart, Music, LogIn, TvMinimalPlay } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'About', href: '/about', icon: <Info className="w-5 h-5" />, newTab: false },
    { name: 'Events', href: '/events', icon: <Calendar className="w-5 h-5" />, newTab: false },
    { name: 'Connect', href: '/connect', icon: <Users className="w-5 h-5" />, newTab: false },
    { name: 'Giving', href: '/giving', icon: <Heart className="w-5 h-5" />, newTab: false },
    { name: 'Live Stream', href: '/livestream', icon: <TvMinimalPlay className="w-5 h-5" />, newTab: false },
    { name: 'Music Workshop', href: '/workshops', icon: <Music className="w-5 h-5" />, newTab: false },
    { name: 'Login', href: 'https://velosai.pro', icon: <LogIn className="w-5 h-5" />, newTab: true },
  ]

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 relative z-50">
            <Link href="/">
              <Image 
                src="/logo/shci-logo.png" 
                alt="logo"  
                width={48} 
                height={48} 
                className="h-12 w-12"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 text-gray-700 hover:text-orange-400 hover:scale-105 hover:translate-y-0.5 duration-300 transition-all px-3 py-2 rounded-md text-sm font-medium"
                target={`${item.newTab ? "_blank" : ""}`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden relative z-50">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
            >
              {isMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-white z-40"
          >
            <div className="min-h-screen flex items-center justify-center">
              <nav className="px-4 py-8 w-full">
                <div className="flex flex-col space-y-8 items-center">
                  {navItems.map((item) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <hr />
                      <Link
                        href={item.href}
                        className="flex flex-col items-center space-y-2 text-3xl font-medium text-gray-900 hover:text-blue-600 transition-colors  px-20 py-2"
                        onClick={() => setIsMenuOpen(false)}
                        target={`${item.newTab ? "_blank" : ""}`}
                      >
                        {React.cloneElement(item.icon, { className: "w-8 h-8" })}
                        <span>{item.name}</span>
                      </Link>
                      <hr />
                    </motion.div>
                  ))}
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header