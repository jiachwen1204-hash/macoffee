'use client'
import { motion } from 'framer-motion'
import { Coffee, ArrowRight } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-section-lg bg-brand-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5c-2 8-8 14-16 16 8 2 14 8 16 16 2-8 8-14 16-16-8-2-14-8-16-16z' fill='%23ffffff' fill-opacity='1'/%3E%3C/svg%3E")` }}
      />
      
      <div className="relative z-10 section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold-500/20 text-gold-400 mb-8">
            <Coffee className="w-10 h-10" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Ready to Elevate Your Coffee?
          </h2>
          
          <p className="text-xl text-brand-100 max-w-2xl mx-auto mb-10">
            Join thousands of coffee lovers who've discovered the joy of curated, 
            premium beans delivered fresh to their door.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#pricing" className="btn-primary text-lg px-10 py-4">
              Choose Your Plan
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#how-it-works" className="text-brand-100 hover:text-white font-medium transition-colors">
              Learn More
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
