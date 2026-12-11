import { Instagram, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (target: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      id="contact"
      className="bg-[#292522] text-[#FFF9F2] pt-16 md:pt-20 pb-10 border-t border-[#FFF9F2]/10"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#FFF9F2]/12">
          {/* Brand Story Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleAnchor(e, '#home')}
              className="font-serif-display text-2xl md:text-3xl tracking-[0.14em] font-medium text-[#FFF9F2] inline-block"
            >
              FRESH FLOWERS
            </a>
            <p className="mt-4 text-sm text-[#FFF9F2]/75 leading-relaxed max-w-sm">
              A luxury floral boutique dedicated to seasonal botanical storytelling, hand-tied silk
              presentation, and flowers that speak without words.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#F4DCE1] font-medium mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF9F2]/80">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleAnchor(e, '#home')}
                  className="hover:text-[#F4DCE1] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#collections"
                  onClick={(e) => handleAnchor(e, '#collections')}
                  className="hover:text-[#F4DCE1] transition-colors"
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleAnchor(e, '#about')}
                  className="hover:text-[#F4DCE1] transition-colors"
                >
                  About the Atelier
                </a>
              </li>
              <li>
                <a
                  href="#bestsellers"
                  onClick={(e) => handleAnchor(e, '#bestsellers')}
                  className="hover:text-[#F4DCE1] transition-colors"
                >
                  Bestsellers
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => handleAnchor(e, '#gallery')}
                  className="hover:text-[#F4DCE1] transition-colors"
                >
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#F4DCE1] font-medium mb-4">
              Boutique Atelier
            </h3>
            <ul className="space-y-3 text-sm text-[#FFF9F2]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D98C9B] shrink-0 mt-0.5" />
                <span>248 Rosewater Lane, Suite 2 · Open Tue–Sun, 8 AM – 7 PM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D98C9B] shrink-0" />
                <a href="tel:+12125550194" className="hover:text-[#F4DCE1] transition-colors tabular-nums">
                  +1 (212) 555-0194
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D98C9B] shrink-0" />
                <a
                  href="mailto:concierge@freshflowers.atelier"
                  className="hover:text-[#F4DCE1] transition-colors"
                >
                  concierge@freshflowers.atelier
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="#gallery"
                  onClick={(e) => handleAnchor(e, '#gallery')}
                  aria-label="Fresh Flowers on Instagram"
                  className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-[#F4DCE1] hover:text-[#FFF9F2] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@freshflowers.atelier</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF9F2]/60">
          <p>&copy; {new Date().getFullYear()} Fresh Flowers Atelier. All rights reserved.</p>
          <p>Hand-tied daily · Sustainable botanical sourcing</p>
        </div>
      </div>
    </footer>
  );
}
