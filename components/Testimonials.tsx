'use client';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Store Owner',
    company: 'Boutique Elegance',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    quote: 'RetailHub transformed our business completely. Sales increased by 45% in just three months, and our customers love the new shopping experience.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Operations Director',
    company: 'Urban Retail Co.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    quote: 'The analytics platform gave us insights we never had before. We can now make data-driven decisions that actually impact our bottom line.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Manager',
    company: 'Fashion Forward',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    quote: 'Our customer engagement has never been better. The loyalty program they designed keeps our customers coming back week after week.',
    rating: 5,
  },
  {
    name: 'David Thompson',
    role: 'Retail Consultant',
    company: 'Thompson & Associates',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    quote: 'I recommend RetailHub to all my clients. Their digital integration solutions are second to none, and the ROI speaks for itself.',
    rating: 5,
  },
  {
    name: 'Jennifer Martinez',
    role: 'CEO',
    company: 'Lifestyle Stores Inc.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
    quote: 'Working with RetailHub was the best decision we made this year. Their team is professional, responsive, and truly understands retail.',
    rating: 5,
  },
  {
    name: 'Robert Kim',
    role: 'Franchise Owner',
    company: 'Metro Market',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    quote: 'The store optimization service helped us redesign our layout, resulting in better traffic flow and a 30% increase in impulse purchases.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full mb-6">
            <Star className="w-5 h-5 text-blue-600 fill-current" />
            <span className="text-blue-600 font-semibold">Trusted by Leading Retailers</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Client Success Stories
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Don't just take our word for it. See what our clients have to say about their experience working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-blue-100" />
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-blue-50"
                />
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-sm text-blue-600 font-medium">{testimonial.company}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}