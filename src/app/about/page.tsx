"use client"

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useIsMounted } from "@/hooks/useIsMounted"
import { useEffect } from "react"

const AboutPage = () => {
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
    <div suppressHydrationWarning className="min-h-screen bg-gray-50 py-20">
      {/* Our Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          initial="initial"
          animate="animate"
          variants={staggerChildren}
        >
          {/* Image */}
          <motion.div 
            className="relative h-[400px] rounded-xl overflow-hidden"
            variants={fadeIn}
          >
            <Image
              src="/images/ourvalues.png"
              alt="Our Values"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div 
            className="space-y-6"
            variants={staggerChildren}
          >
            <motion.h2 
              className="text-4xl font-bold text-gray-900 relative inline-block"
              variants={fadeIn}
            >
              {"Our Values".split("").map((char, index) => (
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
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-200"
              />
            </motion.h2>

            <motion.div 
              className="space-y-4"
              variants={staggerChildren}
            >
              <motion.div variants={fadeIn}>
                <h3 className="text-xl font-semibold text-orange-400">Evangelism First</h3>
                <p className="text-gray-600">We exist to share Christ&lsquo;s love and message with boldness and compassion.</p>
              </motion.div>
              <motion.div variants={fadeIn}>
                <h3 className="text-xl font-semibold text-orange-400">Faith at Work</h3>
                <p className="text-gray-600">We walk by faith in every challenge, trusting God&lsquo;s promises to move mountains.</p>
              </motion.div>
              <motion.div variants={fadeIn}>
                <h3 className="text-xl font-semibold text-orange-400">G12 Discipleship</h3>
                <p className="text-gray-600">We replicate Jesus&lsquo; one‑to‑one and one‑to‑twelve mentorship pattern.</p>
              </motion.div>
              <motion.div variants={fadeIn}>
                <h3 className="text-xl font-semibold text-orange-400">Spirit‑Empowered</h3>
                <p className="text-gray-600">We honor the Holy Spirit&lsquo;s presence, gifts, and guidance in all we do.</p>
              </motion.div>
              <motion.div variants={fadeIn}>
                <h3 className="text-xl font-semibold text-orange-400">Community & Compassion</h3>
                <p className="text-gray-600">We care for one another and extend practical help to our city.</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Join the Family Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerChildren}
        >
          {/* Content */}
          <motion.div 
            className="space-y-6"
            variants={staggerChildren}
          >
            <motion.h2 
              className="text-4xl font-bold text-gray-900 relative inline-block"
              variants={fadeIn}
            >
              {"Join the Family".split("").map((char, index) => (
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
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-200"
              />
            </motion.h2>
            
            <motion.p 
              className="text-lg text-gray-600"
              variants={fadeIn}
            >
              At SHCI, you&lsquo;re not just a visitor—you&lsquo;re family. Whether you&lsquo;re exploring faith for the first time or looking for a place to serve, you&lsquo;ll find belonging here.
            </motion.p>
            
            <motion.div 
              className="space-y-4"
              variants={staggerChildren}
            >
              <motion.h3 
                className="text-xl font-semibold text-gray-900"
                variants={fadeIn}
              >
                We invite you to:
              </motion.h3>
              
              <motion.ul 
                className="space-y-2 text-gray-600"
                variants={staggerChildren}
              >
                <motion.li 
                  className="flex items-center"
                  variants={fadeIn}
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                >
                  <ArrowRight className="w-5 h-5 text-orange-400 mr-2" />
                  Visit our Sunday Worship Service (10:30 AM)
                </motion.li>
                <motion.li 
                  className="flex items-center"
                  variants={fadeIn}
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                >
                  <ArrowRight className="w-5 h-5 text-orange-400 mr-2" />
                  Plug into a Cell Group near you
                </motion.li>
                <motion.li 
                  className="flex items-center"
                  variants={fadeIn}
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                >
                  <ArrowRight className="w-5 h-5 text-orange-400 mr-2" />
                  Volunteer on an outreach team
                </motion.li>
                <motion.li 
                  className="flex items-center"
                  variants={fadeIn}
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                >
                  <ArrowRight className="w-5 h-5 text-orange-400 mr-2" />
                  Attend our Wednesday Equipping & Training Nights
                </motion.li>
              </motion.ul>
            </motion.div>
            
            <motion.p 
              className="text-lg font-medium text-gray-900"
              variants={fadeIn}
            >
              Come plant your faith with us—and watch God bring a harvest!
            </motion.p>
          </motion.div>

          {/* Image */}
          <motion.div 
            className="relative h-[400px] rounded-xl overflow-hidden"
            variants={fadeIn}
          >
            <Image
              src="/images/joinus.jpg"
              alt="Join the Family"
              fill
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}

export default AboutPage