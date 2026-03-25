import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/react-app/components/ui/button';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/pre-designed', label: 'Pre-Designed' },
    { href: '/#how-it-works', label: 'How It Works' },
    { href: '/#testimonials', label: 'Testimonials' }
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass shadow-glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <img
                src="/images/thee-cutecorner-logo.jpg"
                alt="Thee cutecorner logo"
                className="h-10 w-auto rounded-md border border-border/50 bg-white/70 p-1 shadow-sm"
              />
              <div>
                <h1 className="text-xl font-semibold tracking-tight">
                  Thee cutecorner
                </h1>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Button size="sm" className="rounded-full shadow-lg" asChild>
                <a href="/customize">Design Yours</a>
              </Button>
            </div>

            <button
              className="md:hidden p-1"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true">
          <button
            className="absolute inset-0 bg-black/30"
            aria-label="Close mobile menu overlay"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute top-16 left-0 right-0 mx-4 rounded-2xl glass shadow-glass-lg p-5">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-foreground/90 hover:text-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button className="mt-2 w-full rounded-full shadow-lg" asChild>
                <a href="/customize" onClick={() => setIsMenuOpen(false)}>
                  Design Yours
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
