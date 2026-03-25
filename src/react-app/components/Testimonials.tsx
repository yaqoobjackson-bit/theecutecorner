import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Designer',
    content: 'The quality is exceptional. My custom case looks exactly like I designed it. The glassmorphism UI made the process so smooth.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Photographer',
    content: 'Finally, a service that gets it right. High-quality prints, perfect fit, and the ordering process was seamless.',
    rating: 5
  },
  {
    name: 'Emma Williams',
    role: 'Student',
    content: 'Love how easy it was to create my case. The preview feature is amazing and the WhatsApp checkout is genius!',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative bg-gradient-to-b from-background to-[#F8C8DC]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Loved by Customers
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of happy customers
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="glass rounded-3xl p-8 shadow-glass hover:shadow-glass-lg transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-foreground/90 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
