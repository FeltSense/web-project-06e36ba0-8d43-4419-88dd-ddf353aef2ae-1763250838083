'use client';
import { Check, Sparkles } from 'lucide-react';

const features = [
  'Full Store Optimization Analysis',
  'Advanced Sales Analytics Dashboard',
  'Customer Engagement Platform',
  'Digital Integration Suite',
  'Personalized Loyalty Programs',
  'Omnichannel Marketing Tools',
  'Real-time Performance Metrics',
  '24/7 Priority Support',
  'Monthly Strategy Consultations',
  'Custom Implementation Plan',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Everything you need to transform your retail business, all in one comprehensive package.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-blue-500">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">Complete Business Package</h3>
                  <p className="text-blue-100">All features included, no hidden fees</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  <span className="text-white font-semibold">Popular</span>
                </div>
              </div>
            </div>

            <div className="p-12">
              <div className="text-center mb-12">
                <div className="flex items-end justify-center mb-4">
                  <span className="text-5xl font-bold text-gray-900">$29</span>
                  <span className="text-2xl text-gray-600 ml-2 mb-1">/month</span>
                </div>
                <p className="text-gray-600">Billed monthly, cancel anytime</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                      <Check className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <a
                  href="https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center px-8 py-5 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  Get Started Now
                </a>
                <p className="text-center text-sm text-gray-600">
                  🔒 Secure payment powered by Stripe • Cancel anytime
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                    <div className="text-sm text-gray-600">Client Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                    <div className="text-sm text-gray-600">Retailers Served</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">45%</div>
                    <div className="text-sm text-gray-600">Avg. Sales Increase</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}