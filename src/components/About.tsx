import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from './ui/SplitText';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mainPhotoRef = useRef<HTMLDivElement | null>(null);
  const insetPhotoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ff-about-copy',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        },
      );

      if (mainPhotoRef.current) {
        gsap.to(mainPhotoRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (insetPhotoRef.current) {
        gsap.to(insetPhotoRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-32 bg-[#FBF3ED] border-y border-[#292522]/8 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Botanical Imagery */}
          <div className="lg:col-span-6 relative pb-10 md:pb-14">
            <div
              ref={mainPhotoRef}
              className="w-[86%] aspect-[4/5] rounded-[2rem] overflow-hidden bg-[#F4DCE1]/50 border border-[#292522]/8 shadow-sm will-change-transform"
            >
              <img
                src="/images/editorial/about-atelier.webp"
                alt="Florist preparing fresh pink roses, white lilies, and eucalyptus on an oak table"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div
              ref={insetPhotoRef}
              className="absolute right-0 bottom-0 w-[48%] aspect-[3/4] rounded-[1.5rem] overflow-hidden bg-[#FFF9F2] border-4 border-[#FBF3ED] shadow-md will-change-transform"
            >
              <img
                src="/src/assets/images/flower_peony_coral_1797007445593.jpg"
                alt="Coral charm peonies and apricot ranunculus wrapped in warm linen"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Editorial Prose */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="ff-about-copy text-xs tracking-[0.22em] uppercase text-[#87977A] font-medium mb-4">
              The Philosophy · Fresh Flowers Studio
            </p>

            <SplitText
              as="h2"
              text="More Than Flowers, It's an Emotion."
              triggerOnScroll
              className="font-serif-display text-[clamp(2.3rem,4vw,3.7rem)] leading-[1.04] font-medium text-[#292522] max-w-xl"
            />

            <p className="ff-about-copy mt-7 text-base md:text-lg text-[#453D37] leading-[1.75] max-w-xl">
              At Fresh Flowers, we believe every flower tells a story. Our carefully curated
              arrangements bring people closer, celebrate special moments, and turn ordinary days
              into unforgettable memories.
            </p>

            <div className="ff-about-copy mt-10 pt-8 border-t border-[#292522]/10 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="font-serif-display text-xl font-medium text-[#292522]">
                  Hand-Conditioned Daily
                </h3>
                <p className="mt-2 text-sm text-[#544A43] leading-relaxed">
                  Every rose and lily stem is trimmed underwater and nourished in botanical mist
                  before wrapping.
                </p>
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-medium text-[#292522]">
                  Tactile Linen &amp; Silk
                </h3>
                <p className="mt-2 text-sm text-[#544A43] leading-relaxed">
                  Wrapped in breathable blush parchment and finished with double-faced champagne
                  ribbon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
