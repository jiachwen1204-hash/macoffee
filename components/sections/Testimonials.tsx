'use client'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Food Blogger',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    quote: 'Macoffee has transformed my mornings. The quality of beans far exceeds anything I\'ve found in stores. Every month feels like a new adventure!',
    rating: 5,
  },
  {
    name: 'James Chen',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    quote: 'As a coffee enthusiast, I\'m incredibly picky. Macoffee consistently delivers exceptional beans that exceed my expectations. The freshness is unmatched.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Restaurant Owner',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    quote: 'We switched our cafe to Macoffee and our customers noticed the difference immediately. The quality and consistency are outstanding.',
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-section-lg bg-surface">
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge">Testimonials</span>
          <h2 className="section-heading mt-4 mb-4">
            Loved by Coffee Enthusiasts
          </h2>
          <p className="section-subheading mx-auto">
            Join thousands of happy subscribers who've elevated their coffee experience.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-hover relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold-500/20" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-content-secondary leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-100">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-content-primary">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-content-muted">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {[
            { value: '50,000+', label: 'Happy Subscribers' },
            { value: '500+', label: 'Roasters Worldwide' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '30-day', label: 'Money-Back Guarantee' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl md:text-4xl font-heading font-bold text-brand-600">
                {stat.value}
              </p>
              <p className="text-content-muted mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
