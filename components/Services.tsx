'use client';
import { Store, TrendingUp, Users, Zap } from 'lucide-react';

const services = [
  {
    icon: Store,
    title: 'Store Optimization',
    description: 'Transform your retail space with data-driven layout designs, product placement strategies, and customer flow optimization to maximize sales and enhance shopping experiences.',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
  },
  {
    icon: TrendingUp,
    title: 'Sales Analytics',
    description: 'Leverage powerful analytics tools to track performance metrics, understand customer behavior, identify trends, and make informed decisions that drive revenue growth.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
  {
    icon: Users,
    title: 'Customer Engagement',
    description: 'Build lasting relationships with personalized loyalty programs, targeted marketing campaigns, and omnichannel communication strategies that keep customers coming back.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
  },
  {
    icon: Zap,
    title: 'Digital Integration',
    description: 'Seamlessly connect your physical and digital presence with modern POS systems, e-commerce platforms, inventory management, and social media integration.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Comprehensive solutions designed to help your retail business thrive in today's competitive marketplace.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-blue-600 p-3 rounded-xl shadow-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}