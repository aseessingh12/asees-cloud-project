import { Star, Leaf, Package, Shield } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'Best phone case I\'ve ever owned. The quality is exceptional and it feels premium.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      text: 'Dropped my phone twice already. Not a scratch! Worth every penny.',
      rating: 5,
    },
    {
      name: 'Emma Davis',
      text: 'The leather case aged beautifully. It looks even better after 6 months of use.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Leaf className="w-8 h-8 text-green-600" />
              <h2 className="text-3xl font-bold text-slate-900">Sustainable by Design</h2>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Every Mobile11 case is crafted with the environment in mind. We use recycled materials,
              eco-friendly packaging, and sustainable manufacturing processes.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Package className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900">Plastic-Free Packaging</h3>
                  <p className="text-sm text-slate-600">100% recyclable materials</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900">2-Year Warranty</h3>
                  <p className="text-sm text-slate-600">Quality guaranteed</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">What Our Customers Say</h2>
            <div className="space-y-4">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 mb-3">{testimonial.text}</p>
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
