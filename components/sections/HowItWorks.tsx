'use client'
import { motion } from 'framer-motion'
import { Check, Coffee, Package, Heart } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Coffee,
    title: 'Choose Your Preference',
    description: 'Select your roast level, grind type, and frequency that matches your taste.',
  },
  {
    number: '02',
    icon: Package,
    title: 'We Curate & Roast',
    description: 'Our experts select the finest beans and roast them to perfection just for you.',
  },
  {
    number: '03',
    icon: Heart,
    title: 'Enjoy Every Cup',
    description: 'Receive fresh, delicious coffee at your door and savor the exceptional taste.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-section-lg bg-surface">
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge">How It Works</span>
          <h2 className="section-heading mt-4 mb-4">
            Three Simple Steps
          </h2>
          <p className="section-subheading mx-auto">
            From bean to cup, we make it effortless.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-gold-500/50 to-gold-500/20" />
              )}
              
              <div className="text-center">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-900 text-gold-400 font-heading text-lg font-bold mb-6">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold-500/10 text-gold-600 mb-6">
                  <step.icon className="w-10 h-10" />
                </div>
                
                <h3 className="font-heading text-2xl font-bold text-content-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-content-secondary leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <a href="#pricing" className="btn-primary">
            Start Your Journey
          </a>
        </motion.div>
      </div>
    </section>
  )
}
