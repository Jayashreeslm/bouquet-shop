import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ArrowUpRight } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/products';
import { SplitText } from './ui/SplitText';
import { TiltedCard } from './ui/TiltedCard';

gsap.registerPlugin(ScrollTrigger);

export function Gallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ff-gallery-tile',
        { y: 34, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ff-gallery-grid',
            start: 'top 82%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="py-20 md:py-28 bg-[#FFF9F2]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#292522]/10 pb-8 mb-12">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#642E3A] font-medium mb-3">
              Editorial Lookbook
            </p>
            <SplitText
              as="h2"
              text="A World in Bloom"
              triggerOnScroll
              className="font-serif-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.05] font-medium text-[#292522]"
            />
          </div>
          <p className="text-sm md:text-base text-[#544A43] max-w-md leading-relaxed">
            Moments inside the Fresh Flowers workroom — from raw de-thorned stems to silk-tied
            creations.
          </p>
        </div>

        <div className="ff-gallery-grid columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8">
          {GALLERY_ITEMS.map((item) => (
            <TiltedCard
              key={item.id}
              maxTilt={3.5}
              className="ff-gallery-tile break-inside-avoid group rounded-2xl overflow-hidden bg-[#F7ECEB] border border-[#292522]/8"
            >
              <figure>
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View ${item.title} in lightbox`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#642E3A]"
                >
                  <div className={`relative overflow-hidden ${item.aspectClass}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-106 will-change-transform"
                    />
                  </div>
                  <figcaption className="p-5 bg-[#FFFDF9] flex items-center justify-between gap-3">
                    <div>
                      <p className="font-serif-display text-xl font-medium text-[#292522] group-hover:text-[#642E3A] transition-colors">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-[#6C625B]">{item.caption}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#6C625B] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#642E3A]" />
                  </figcaption>
                </button>
              </figure>
            </TiltedCard>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-[#292522]/80 flex items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-[#FFF9F2] rounded-2xl overflow-hidden border border-[#292522]/15 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close gallery image"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FFF9F2]/92 text-[#292522] flex items-center justify-center hover:text-[#642E3A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[72vh] overflow-hidden bg-[#F4DCE1]/40">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[72vh] object-contain mx-auto"
              />
            </div>
            <div className="p-6 flex items-baseline justify-between gap-4 border-t border-[#292522]/10">
              <div>
                <h3 className="font-serif-display text-2xl font-medium text-[#292522]">
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#544A43]">{selectedItem.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
