import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      {/* Our Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-[400px] rounded-xl overflow-hidden">
            <Image
              src="/images/ourvalues.png"
              alt="Our Values"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">Our Values</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-blue-600">Evangelism First</h3>
                <p className="text-gray-600">We exist to share Christ's love and message with boldness and compassion.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-blue-600">Faith at Work</h3>
                <p className="text-gray-600">We walk by faith in every challenge, trusting God's promises to move mountains.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-blue-600">G12 Discipleship</h3>
                <p className="text-gray-600">We replicate Jesus' one‑to‑one and one‑to‑twelve mentorship pattern.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-blue-600">Spirit‑Empowered</h3>
                <p className="text-gray-600">We honor the Holy Spirit's presence, gifts, and guidance in all we do.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-blue-600">Community & Compassion</h3>
                <p className="text-gray-600">We care for one another and extend practical help to our city.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Family Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">Join the Family</h2>
            <p className="text-lg text-gray-600">
              At SHCI, you're not just a visitor—you're family. Whether you're exploring faith for the first time or looking for a place to serve, you'll find belonging here.
            </p>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">We invite you to:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <ArrowRight className="w-5 h-5 text-blue-600 mr-2" />
                  Visit our Sunday Worship Service (10 AM English, 6 PM Tagalog)
                </li>
                <li className="flex items-center">
                  <ArrowRight className="w-5 h-5 text-blue-600 mr-2" />
                  Plug into a Cell Group near you
                </li>
                <li className="flex items-center">
                  <ArrowRight className="w-5 h-5 text-blue-600 mr-2" />
                  Volunteer on an outreach team
                </li>
                <li className="flex items-center">
                  <ArrowRight className="w-5 h-5 text-blue-600 mr-2" />
                  Attend our Wednesday Equipping & Training Nights
                </li>
              </ul>
            </div>
            <p className="text-lg font-medium text-gray-900">
              Come plant your faith with us—and watch God bring a harvest!
            </p>
          </div>

          {/* Image */}
          <div className="relative h-[400px] rounded-xl overflow-hidden">
            <Image
              src="/images/joinus.jpg"
              alt="Join the Family"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage