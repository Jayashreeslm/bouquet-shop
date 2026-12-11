import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, FloralCollection } from '../data/collections';
import { SplitText } from './ui/SplitText';
import { TiltedCard } from './ui/TiltedCard';

gsap.registerPlugin(ScrollTrigger);

interface CollectionsProps {
  onSelectCollection: (collectionId: string) => void;
}

export function Collections({ onSelectCollection }: CollectionsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ff-collection-card',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ff-collections-grid',
            start: 'top 82%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="collections" ref={sectionRef} className="py-20 md:py-28 bg-[#FFF9F2]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#292522]/10 pb-8 mb-12 md:mb-14">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#642E3A] font-medium mb-3">
              Curated Floral Chapters
            </p>
            <SplitText
              as="h2"
              text="Discover Our Collections"
              triggerOnScroll
              className="font-serif-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.05] font-medium text-[#292522]"
            />
          </div>
          <p className="text-sm md:text-base text-[#544A43] max-w-md leading-relaxed">
            Six seasonal expressions arranged in our studio each morning — select any collection to
            explore its signature stems.
          </p>
        </div>

        <div className="ff-collections-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
          {COLLECTIONS.map((item: FloralCollection) => (
            <TiltedCard key={item.id} maxTilt={4} className="ff-collection-card group">
              <article className="h-full flex flex-col bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#292522]/8 transition-shadow duration-300 group-hover:shadow-md">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F4DCE1]/45">
                  <img
                    src={item.image}
                    alt={`${item.title} floral collection`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 will-change-transform"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6C625B] mb-2">
                      <span>{item.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.stemCount}</span>
                    </div>

                    <h3 className="font-serif-display text-2xl md:text-[1.75rem] font-medium text-[#292522]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#544A43] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#292522]/8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectCollection(item.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#642E3A] hover:text-[#4F222D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#642E3A]"
                    >
                      <span>Explore Collection</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </TiltedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
