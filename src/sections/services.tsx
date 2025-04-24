"use client"

import React, { useEffect } from 'react'
import { Church, Users, ListTodo, Clock } from 'lucide-react'
import { motion } from 'motion/react'
import { useIsMounted } from "@/hooks/useIsMounted"

const Services = () => {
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

  // Animation variants
  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section suppressHydrationWarning className="py-16 px-4 bg-gray-50">
      {/* Hero Section with Video */}
      <motion.div 
        className="max-w-7xl mx-auto mb-16"
        initial="initial"
        animate="animate"
        variants={staggerChildren}
      >
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          variants={staggerChildren}
        >
          {/* Video Container */}
          <motion.div 
            className="relative aspect-video w-full rounded-lg overflow-hidden shadow-xl"
            variants={fadeIn}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <iframe
              src="https://www.youtube.com/embed/jh23P4pv_J4"
              className="absolute top-0 left-0 w-full h-full"
              style={{ border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen={true}
            ></iframe>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            className="space-y-4 px-4"
            variants={staggerChildren}
          >
            <motion.h2 
              className="text-4xl font-bold text-gray-900 relative inline-block"
              variants={fadeIn}
            >
              {"New to Seedtime Dasma?".split("").map((char, index) => (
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
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-orange-200"
              />
            </motion.h2>
            
            <motion.p 
              className="text-lg text-gray-600"
              variants={fadeIn}
            >
              At Seedtime & Harvest Church International, we believe that every seed of faith planted in the hearts of people will bring a harvest of transformation, purpose, and eternal impact.
            </motion.p>
            
            <motion.a 
              href="https://www.facebook.com/SHCIFAMILY/" 
              target='_blank' 
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-400 hover:bg-orange-500 transition-colors"
              variants={fadeIn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More About Us
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Services Schedule */}
      <motion.div 
        className="max-w-7xl mx-auto mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerChildren}
      >
        <motion.div 
          className="text-center mb-12"
          variants={fadeIn}
        >
          <motion.h2 
            className="text-3xl font-bold text-gray-900"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Our Services
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-orange-400 mx-auto mt-4"
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "6rem", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          ></motion.div>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerChildren}
        >
          {/* Sunday Service Card */}
          <motion.div 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            variants={fadeIn}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
          >
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Sunday Service</h3>
            <p className="text-gray-600 mb-2">Main Worship Service</p>
            <p className="text-orange-500 font-medium">10:30 AM</p>
          </motion.div>

          {/* Youth Service Card */}
          <motion.div 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            variants={fadeIn}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
          >
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Youth LAUD</h3>
            <p className="text-gray-600 mb-2">Youth Gathering</p>
            <p className="text-orange-500 font-medium">Friday @ 6:00 PM</p>
          </motion.div>

          {/* Mid-Week Service Card */}
          <motion.div 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            variants={fadeIn}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
          >
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Mid-Week Service</h3>
            <p className="text-gray-600 mb-2">Prayer & Trainings</p>
            <p className="text-orange-500 font-medium">Wednesday @ 7:00 PM</p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Services Cards */}
      <motion.div 
        className="max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerChildren}
      >
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8" 
          variants={staggerChildren}
        >
          {/* Prayer Card */}
          <motion.div 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            variants={fadeIn}
            whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.3 } }}
          >
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Church className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Ask for Prayer</h3>
            <p className="text-gray-600">We&lsquo;d love to pray with you.</p>
            <motion.a 
              href="https://www.facebook.com/SHCIFAMILY/" 
              target='_blank' 
              className="mt-4 text-orange-500 hover:text-orange-600 font-medium inline-flex items-center"
              whileHover={{ x: 5, transition: { duration: 0.2 } }}
            >
              Request Prayer
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>

          {/* LifeGroup Card */}
          <motion.div 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            variants={fadeIn}
            whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.3 } }}
          >
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Join a LifeGroup</h3>
            <p className="text-gray-600">Find the people you can grow, laugh, and pray with.</p>
            <motion.a 
              href="https://www.facebook.com/SHCIFAMILY/" 
              target='_blank' 
              className="mt-4 text-orange-500 hover:text-orange-600 font-medium inline-flex items-center"
              whileHover={{ x: 5, transition: { duration: 0.2 } }}
            >
              Find a Group
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Next Steps Card */}
          <motion.div 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            variants={fadeIn}
            whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.3 } }}
          >
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <ListTodo className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">More Next Steps</h3>
            <p className="text-gray-600">Find the next step on your journey.</p>
            <motion.a 
              href="https://www.facebook.com/SHCIFAMILY/" 
              target='_blank' 
              className="mt-4 text-orange-500 hover:text-orange-600 font-medium inline-flex items-center"
              whileHover={{ x: 5, transition: { duration: 0.2 } }}
            >
              Explore Steps
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Services