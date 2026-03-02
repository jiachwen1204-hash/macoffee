'use client'
import { motion } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/Accordion'

const faqs = [
  {
    question: 'How does the subscription work?',
    answer: 'Simply choose your plan, select your preferences (roast level, grind type, frequency), and we\'ll curate and deliver fresh coffee to your door every month. You can pause, skip, or cancel anytime.',
  },
  {
    question: 'How fresh is the coffee?',
    answer: 'We partner with roasters who roast to order. Your beans are typically roasted within 24-48 hours of shipping, ensuring maximum freshness and flavor when they arrive at your door.',
  },
  {
    question: 'Can I customize my selection?',
    answer: 'Absolutely! You can specify your preferred roast level (light, medium, dark), grind type (whole bean, drip, espresso, French press), and even note flavor preferences. We\'ll curate based on your tastes.',
  },
  {
    question: 'Where do you source your coffee?',
    answer: 'We partner with over 500 award-winning roasters and specialty coffee producers from around the world. Every bean is ethically sourced directly from farms, ensuring fair prices for farmers and exceptional quality for you.',
  },
  {
    question: 'How much is shipping?',
    answer: 'Shipping is completely free on all plans! We deliver anywhere in the continental US at no additional cost to you.',
  },
  {
    question: 'Can I skip a month or cancel?',
    answer: 'Yes, you\'re in control. Skip a month anytime through your account, or cancel with no penalties. We believe in flexibility and want you to love every cup.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-section-lg bg-surface-raised">
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge">FAQ</span>
          <h2 className="section-heading mt-4 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="section-subheading mx-auto">
            Everything you need to know about Macoffee.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <AccordionItem 
                  value={`item-${index}`}
                  className="border border-surface-border rounded-lg px-6 bg-surface-raised"
                >
                  <AccordionTrigger className="text-left font-heading text-lg font-semibold text-content-primary hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-content-secondary leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-content-secondary">
            Still have questions?{' '}
            <a href="#" className="text-brand-600 font-semibold hover:underline">
              Contact our team
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
