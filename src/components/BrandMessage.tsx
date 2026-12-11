import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function BrandMessage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const petalLeftRef = useRef<SVGSVGElement | null>(null);
  const petalRightRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bgImg = bgImgRef.current;
    const copy = copyRef.current;
    if (!section || !bgImg || !copy) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgImg,
        { scale: 1.22, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      if (petalLeftRef.current) {
        gsap.to(petalLeftRef.current, {
          yPercent: -35,
          rotation: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (petalRightRef.current) {
        gsap.to(petalRightRef.current, {
          yPercent: 32,
          rotation: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.fromTo(
        copy,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 74%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[78vh] md:min-h-[86vh] flex items-center justify-center overflow-hidden bg-[#292522]"
    >
      <img
        ref={bgImgRef}
        src="/images/editorial/brand-closeup.webp"
        alt="Close-up of soft pink garden roses and luminous white lilies"
        loading="lazy"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/82 via-[#292522]/45 to-[#292522]/35" />

      <svg
        ref={petalLeftRef}
        aria-hidden="true"
        viewBox="0 0 80 80"
        className="absolute left-[14%] top-[24%] w-12 h-12 text-[#F4DCE1]/50 pointer-events-none will-change-transform"
      >
        <path
          d="M40 8C56 18 68 38 62 56C56 72 34 74 22 62C10 50 18 22 40 8Z"
          fill="currentColor"
        />
      </svg>
      <svg
        ref={petalRightRef}
        aria-hidden="true"
        viewBox="0 0 80 80"
        className="absolute right-[16%] bottom-[22%] w-10 h-10 text-[#D98C9B]/55 pointer-events-none will-change-transform"
      >
        <path
          d="M40 10C58 18 66 44 54 60C42 74 22 66 18 48C14 30 24 18 40 10Z"
          fill="currentColor"
        />
      </svg>

      <div ref={copyRef} className="relative z-10 max-w-4xl mx-auto px-6 text-center text-[#FFF9F2]">
        <p className="text-xs tracking-[0.26em] uppercase text-[#F4DCE1] font-medium mb-5">
          Fresh Flowers Manifesto
        </p>
        <h2 className="font-serif-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.98] font-medium text-balance">
          Let Every Moment Bloom.
        </h2>
        <p className="mt-6 text-base md:text-lg text-[#FFF9F2]/90 max-w-xl mx-auto leading-relaxed">
          From quiet Sunday mornings to milestone celebrations, each petal is conditioned for scent,
          movement, and lasting grace.
        </p>
      </div>
    </section>
  );
}
