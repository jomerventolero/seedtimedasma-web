import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Youtube } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section with Logo and Social */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link href="/">
              <Image 
                src="/logo/shci-logo.png" 
                alt="SHCI Logo" 
                width={48} 
                height={48}
                className="h-12 w-12"
              />
            </Link>
            <p className="text-sm">
              Building lives, transforming communities, and advancing God's kingdom through the power of His Word.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/events" className="hover:text-white transition-colors">Events</Link></li>
              <li><Link href="/connect" className="hover:text-white transition-colors">Connect</Link></li>
              <li><Link href="/giving" className="hover:text-white transition-colors">Giving</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li>BLK F15 Lot 1</li>
              <li>Brgy. San Nicolas II, Dasmarinas</li>
              <li>Cavite, Philippines</li>
              <li className="pt-2">seedtimeharvest2019@gmail.com</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a 
                href="https://facebook.com/SHCIFAMILY" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="https://instagram.com/seedtimechurchdasma" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://www.youtube.com/@seedtimeandharvestchurchin4074" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section with Copyright */}
        <div className="pt-8 mt-8 border-t border-gray-800 text-sm text-center">
          <p>© {currentYear} Seedtime & Harvest Church International. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer