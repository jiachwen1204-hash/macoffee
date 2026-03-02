'use client'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Explorer',
    description: 'Perfect for casual coffee lovers',
    price: 24,
    features: [
      '1 bag (250g) per month',
      'Single origin selections',
      'Roast date freshness',
      'Tasting notes card',
      'Free shipping',
    ],
    popular: false,
  },
  {
    name: 'Connoisseur',
    description: 'For those who appreciate excellence',
    price: 39,
    features: [
      '2 bags (500g) per month',
      'Rare & exclusive beans',
      'Priority access to limited releases',
      'Detailed origin stories',
      'Free shipping',
      'Cancel anytime',
    ],
    popular: true,
  },
  {
    name: 'Aficionado',
    description: 'The ultimate coffee experience',
    price: 59,
    features: [
      '3 bags (750g) per month',
      'Award-winning roasters only',
      'Exclusive member blends',
      'Quarterly coffee tasting kit',
      'Priority customer support',
      'Free shipping',
      'Free accessories',
    ],
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-section-lg bg-surface-raised">
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge">Pricing</span>
          <h2 className="section-heading mt-4 mb-4">
            Choose Your Plan
          </h2>
          <p className="section-subheading mx-auto">
            Flexible plans to match your coffee journey.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative card ${
                plan.popular 
                  ? 'border-gold-500 shadow-glow scale-105 z-10' 
                  : 'border-surface-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-gold-500 text-content-primary text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-heading text-2xl font-bold text-content-primary mb-2">
                  {plan.name}
                </h3>
                <p className="text-content-secondary text-sm">
                  {plan.description}
                </p>
              </div>

              <div className="text-center mb-8">
                <span className="text-5xl font-heading font-bold text-content-primary">
                  ${plan.price}
                </span>
                <span className="text-content-muted">/month</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-gold-500 flex-shrink-0" />
                    <span className="text-content-secondary text-sm">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-pill font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gold-500 hover:bg-gold-600 text-content-primary'
                    : 'border-2 border-brand-700 text-brand-700 hover:bg-brand-700 hover:text-white'
                }`}
              >
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>

        {/* Money-back guarantee */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-content-muted mt-12"
        >
          🔒 30-day money-back guarantee. No questions asked.
        </motion.p>
      </div>
    </section>
  )
}
