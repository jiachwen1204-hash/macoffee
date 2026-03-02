'use client'
import Link from 'next/link'
import { Coffee, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100 py-16">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8 text-gold-400" />
              <span className="font-heading text-2xl font-bold text-white">
                Macoffee
              </span>
            </Link>
            <p className="text-brand-200 leading-relaxed mb-6">
              Curating the world's finest coffee beans and delivering them fresh to your door.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-gold-500 hover:text-brand-900 transition-all duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-gold-500 hover:text-brand-900 transition-all duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-gold-500 hover:text-brand-900 transition-all duration-200">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'How It Works', 'Pricing', 'Testimonials', 'FAQ'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-brand-200 hover:text-gold-400 transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Roasters', 'Sustainability', 'Careers', 'Press'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-brand-200 hover:text-gold-400 transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-brand-200">
                <Mail className="w-5 h-5 text-gold-400" />
                <a href="mailto:hello@macoffee.com" className="hover:text-gold-400 transition-colors">
                  hello@macoffee.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-brand-200">
                <Phone className="w-5 h-5 text-gold-400" />
                <a href="tel:+1234567890" className="hover:text-gold-400 transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3 text-brand-200">
                <MapPin className="w-5 h-5 text-gold-400" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-brand-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-300 text-sm">
            © {new Date().getFullYear()} Macoffee. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-brand-300 hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-brand-300 hover:text-gold-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-brand-300 hover:text-gold-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
