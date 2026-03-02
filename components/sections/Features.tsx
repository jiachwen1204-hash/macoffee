'use client'
import { motion } from 'framer-motion'
import { Bean, Award, Leaf, Clock } from 'lucide-react'

const features = [
  {
    icon: Bean,
    title: 'Curated Selection',
    description: 'Expert roasters handpick the finest beans from farms worldwide, ensuring exceptional quality in every shipment.',
  },
  {
    icon: Award,
    title: 'Award-Winning Partners',
    description: 'We partner exclusively with award-winning roasters who share our passion for excellence.',
  },
  {
    icon: Leaf,
    title: 'Ethically Sourced',
    description: 'Every bean is ethically sourced directly from farmers, supporting sustainable practices.',
  },
  {
    icon: Clock,
    title: 'Freshly Delivered',
    description: 'Beans are roasted to order and shipped within 24 hours for peak freshness and flavor.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-section-lg bg-surface-raised">
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge">Why Macoffee</span>
          <h2 className="section-heading mt-4 mb-4">
            The Macoffee Difference
          </h2>
          <p className="section-subheading mx-auto">
            We believe every cup of coffee should be an extraordinary experience.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-hover text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-500/10 text-gold-600 mb-6 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold text-content-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-content-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
