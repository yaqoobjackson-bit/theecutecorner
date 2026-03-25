import { type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/react-app/components/ui/button';

const showcaseCases = [
  {
    id: 'blue',
    name: 'Blueberry Edition',
    imageUrl: '/images/redbull-blue.avif'
  },
  {
    id: 'purple',
    name: 'Acai Purple Edition',
    imageUrl: '/images/redbull-purple.jpg'
  },
  {
    id: 'yellow',
    name: 'Tropical Yellow Edition',
    imageUrl: '/images/redbull-yellow.jpg'
  },
  {
    id: 'yellow-alt',
    name: 'Yellow Pop Edition',
    imageUrl: '/images/redbull-yellow-2.jpg'
  },
  {
    id: 'pink',
    name: 'Pink Summer Edition',
    imageUrl: '/images/redbull-pink.webp'
  }
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      >
        <source src="/videos/homepage-bg.mp4" type="video/mp4" />
        <source src="/videos/homepage-bg.webm" type="video/webm" />
      </video>
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-background/75 via-[#FFF9FB]/62 to-[#F8C8DC]/42" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-8 sm:pb-10">
        <div className="space-y-8">
          <h1 className="text-2xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] sm:leading-tight flex items-center justify-center gap-2 sm:gap-5 flex-wrap px-2">
            <span>Your Case</span>
            <span className="text-gradient leading-none">&bull;</span>
            <span className="text-gradient">Your Style</span>
            <span className="text-gradient leading-none">&bull;</span>
            <span>Your Identity</span>
          </h1>

          <p className="text-[15px] sm:text-2xl leading-relaxed text-black/80 max-w-[92vw] sm:max-w-2xl mx-auto font-light px-2 sm:px-0">
            Design premium phone cases with your own images.
            Crafted with precision. Delivered with care.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="rounded-full text-base px-8 shadow-glass-lg hover:shadow-xl transition-all"
              asChild
            >
              <a href="/customize">
                Design Yours
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full text-base px-8 glass border-border/50 hover:bg-accent/50 transition-all"
              asChild
            >
              <a href="/#featured">Explore Cases</a>
            </Button>
          </div>
        </div>

        <div className="mt-4 sm:mt-8 max-w-5xl mx-auto">
          <div className="showcase-roulette">
            <div className="showcase-roulette-track">
              {showcaseCases.map((item, index) => (
                <article
                  key={item.id}
                  className="showcase-roulette-card glass rounded-2xl p-1 sm:p-1.5 shadow-glass-lg"
                  style={
                    {
                      '--card-index': index
                    } as CSSProperties
                  }
                >
                  <div className="aspect-[2/3] overflow-hidden rounded-xl sm:rounded-2xl bg-white">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-contain sm:object-cover showcase-image"
                    />
                  </div>
                  <p className="text-[10px] sm:text-sm font-medium text-foreground/80 mt-1 px-1">
                    {item.name}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-black/70 sm:hidden">3D featured carousel spins automatically</p>

        </div>
      </div>
    </section>
  );
}
