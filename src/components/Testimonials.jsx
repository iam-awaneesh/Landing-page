import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechCorp',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    content: 'This platform has completely transformed how we operate. The analytics alone have saved us countless hours and helped us make data-driven decisions.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'CTO at StartupX',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    content: 'The integration capabilities are phenomenal. We connected all our tools in minutes, and the automation features have boosted our productivity by 300%.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Product Manager at InnovateCo',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    content: 'Customer support is exceptional. Any issue we have is resolved within minutes. It is rare to find a company that truly cares about its customers.',
    rating: 5,
  },
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="section bg-gray-50/50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge badge-secondary mb-4">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Loved by{' '}
            <span className="gradient-text">Teams</span>
          </h2>
          <p className="text-lg text-gray-600 text-balance">
            Do not just take our word for it. Here is what our customers have to say 
            about their experience with our platform.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="card relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full gradient-bg flex items-center justify-center shadow-lg">
                <Quote className="w-5 h-5 text-white" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100"
                />
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
