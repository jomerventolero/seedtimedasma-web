"use client"
import { motion } from "framer-motion"
import Image from "next/image"

const GivingPage = () => {
  return (
    <>
      <div className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Give with a Grateful Heart
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              &ldquo;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo; - 2 Corinthians 9:7
            </p>
          </motion.div>

          {/* Giving Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* GCash Option */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-center mb-6">
                <Image 
                  src="/gcash.svg" 
                  alt="GCash" 
                  className="h-12"
                />
              </div>
              <h3 className="text-xl font-semibold text-center mb-4">GCash</h3>
              <p className="text-gray-600 text-center mb-4">
                Send your giving through GCash
              </p>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="font-mono text-lg text-blue-800">09972562524</p>
              </div>
            </motion.div>

            {/* Maya Option */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-center mb-6">
                <Image 
                  src="/maya.svg" 
                  alt="Maya" 
                  className="h-12"
                />
              </div>
              <h3 className="text-xl font-semibold text-center mb-4">Maya</h3>
              <p className="text-gray-600 text-center mb-4">
                Send your giving through Maya
              </p>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <p className="font-mono text-lg text-green-800">09763037995</p>
              </div>
            </motion.div>
          </div>

          {/* Additional Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Why We Give</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Giving is an act of worship that helps support our ministry and enables us to continue spreading God&lsquo;s word and serving our community.
            </p>
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default GivingPage