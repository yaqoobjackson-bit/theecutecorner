import { Instagram, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '27615102889';

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/images/thee-cutecorner-logo.jpg"
                alt="Thee cutecorner logo"
                className="h-9 w-auto rounded-md border border-border/50 bg-white/70 p-1 shadow-sm"
              />
              <span className="font-semibold">Thee cutecorner</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              Premium custom phone cases designed by you.
              <br />
              <br />
              Pre-orders only
              <br />
              Based in CPT Pinelands
              <br />
              Nationwide delivery
              <br />
              Est. 2022
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Design Cases
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Phone Models
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Case Types
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/about" className="hover:text-foreground transition-colors">
                  About
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-3 h-3" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a href="/customize" className="hover:text-foreground transition-colors">
                  Design Case
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/thee_cutecorner_/?__pwa=1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-muted hover:bg-accent flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© 2022 Thee cutecorner. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
