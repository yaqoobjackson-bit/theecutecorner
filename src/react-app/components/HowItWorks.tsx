import { Smartphone, Upload, Palette, ShoppingBag } from 'lucide-react';

const steps = [
  {
    icon: Smartphone,
    title: 'Select Your Phone',
    description: 'Choose from iPhone and Samsung Galaxy models'
  },
  {
    icon: Upload,
    title: 'Upload Your Design',
    description: 'Add your favorite photo or artwork'
  },
  {
    icon: Palette,
    title: 'Customize',
    description: 'Adjust, rotate, and perfect your design'
  },
  {
    icon: ShoppingBag,
    title: 'Order Instantly',
    description: 'Complete checkout via WhatsApp in seconds'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground">
            Four simple steps to your perfect case
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative group"
            >
              <div className="glass rounded-3xl p-8 shadow-glass hover:shadow-glass-lg transition-all duration-300 h-full">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                  {index + 1}
                </div>
                
                <div className="mb-6 mt-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#F8C8DC]/30 to-[#C6A75E]/30 rounded-2xl flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-accent" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
