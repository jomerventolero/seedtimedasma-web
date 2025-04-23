import React from 'react'
import { Church, Users, ListTodo, Clock } from 'lucide-react'

const Services = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      {/* Hero Section with Video */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Video Container */}
          <div className="relative aspect-video w-full rounded-lg overflow-hidden shadow-xl">
            <iframe
              src="https://www.youtube.com/embed/jh23P4pv_J4"
              className="absolute top-0 left-0 w-full h-full"
              style={{ border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen={true}
            ></iframe>
          </div>

          {/* Text Content */}
          <div className="space-y-4 px-4">
            <h2 className="text-4xl font-bold text-gray-900">New to Seedtime Dasma?</h2>
            <p className="text-lg text-gray-600">
            At Seedtime & Harvest Church International, we believe that every seed of faith planted in the hearts of people will bring a harvest of transformation, purpose, and eternal impact.
            </p>
            <a href="https://www.facebook.com/SHCIFAMILY/" target='_blank' className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
              Learn More About Us
            </a>
          </div>
        </div>
      </div>

      {/* Services Schedule */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sunday Service Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Sunday Service</h3>
            <p className="text-gray-600 mb-2">Main Worship Service</p>
            <p className="text-blue-600 font-medium">10:30 AM</p>
          </div>

          {/* Youth Service Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-pink-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-pink-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Youth LAUD</h3>
            <p className="text-gray-600 mb-2">Youth Gathering</p>
            <p className="text-pink-600 font-medium">Friday @ 6:00 PM</p>
          </div>

          {/* Mid-Week Service Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Mid-Week Service</h3>
            <p className="text-gray-600 mb-2">Prayer & Trainings</p>
            <p className="text-purple-600 font-medium">Wednesday @ 7:00 PM</p>
          </div>
        </div>
      </div>

      {/* Services Cards */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Prayer Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Church className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Ask for Prayer</h3>
            <p className="text-gray-600">We&lsquo;d love to pray with you.</p>
            <a href="https://www.facebook.com/SHCIFAMILY/" target='_blank' className="mt-4 text-blue-600 hover:text-blue-800 font-medium">
              Request Prayer →
            </a>
          </div>

          {/* LifeGroup Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Join a LifeGroup</h3>
            <p className="text-gray-600">Find the people you can grow, laugh, and pray with.</p>
            <a href="https://www.facebook.com/SHCIFAMILY/" target='_blank' className="mt-4 text-blue-600 hover:text-blue-800 font-medium">
              Find a Group →
            </a>
          </div>

          {/* Next Steps Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <ListTodo className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">More Next Steps</h3>
            <p className="text-gray-600">Find the next step on your journey.</p>
            <a href="https://www.facebook.com/SHCIFAMILY/" target='_blank' className="mt-4 text-blue-600 hover:text-blue-800 font-medium">
              Explore Steps →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services