import { Construction } from 'lucide-react'
import Link from 'next/link'

const GivingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-lg mx-auto text-center">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-3 rounded-full">
              <Construction className="w-12 h-12 text-blue-600" />
            </div>
          </div>

          {/* Text Content */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Under Development
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            We&lsquo;re working hard to bring you an amazing experience. 
            Please check back soon!
          </p>

          {/* Button */}
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-pink-400 to-orange-400 hover:scale-105 transition-all"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default GivingPage