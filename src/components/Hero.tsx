import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { SplitText } from './ui/SplitText';
import { MagneticButton } from './ui/MagneticButton';
import { ThreePetalsStage } from './ThreePetalsStage';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
  scrollVelocityRef: React.MutableRefObject<number>;
  onExploreClick: () => void;
  onStoryClick: () => void;
}

export function Hero({ ready, scrollVelocityRef, onExploreClick, onStoryClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyColRef = useRef<HTMLDivElement | null>(null);
  const imageCardRef = useRef<HTMLDivElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const kickerRef = useRef<HTMLParagraphElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const badgeOverlayRef = useRef<HTMLDivElement | null>(null);

  // Set crisp pre-reveal initial state before curtain opens
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    if (!ready) {
      gsap.set([kickerRef.current, subtitleRef.current, ctaRef.current, metricsRef.current, badgeOverlayRef.current], {
        y: 26,
        opacity: 0,
      });
      gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: 'left center' });
      if (imageCardRef.current) {
        gsap.set(imageCardRef.current, {
          clipPath: 'inset(12% 8% 12% 8% round 2.5rem)',
          opacity: 0.4,
        });
      }
      if (imageWrapRef.current) {
        gsap.set(imageWrapRef.current, { scale: 1.18 });
      }
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const entranceTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      entranceTl
        .to(
          imageCardRef.current,
          {
            clipPath: 'inset(0% 0% 0% 0% round 2rem)',
            opacity: 1,
            duration: 1.25,
          },
          0.05,
        )
        .to(
          imageWrapRef.current,
          {
            scale: 1,
            duration: 1.45,
            ease: 'power3.out',
          },
          0.05,
        )
        .to(
          kickerRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
          },
          0.12,
        )
        .to(
          dividerRef.current,
          {
            scaleX: 1,
            duration: 0.9,
          },
          0.38,
        )
        .to(
          [subtitleRef.current, ctaRef.current, metricsRef.current],
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
          },
          0.42,
        )
        .to(
          badgeOverlayRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
          },
          0.65,
        );
    }, section);

    return () => ctx.revert();
  }, [ready]);

  // Layered scroll counter-parallax
  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    if (!section || !imageWrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (copyColRef.current) {
        gsap.to(copyColRef.current, {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.to(imageWrap, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleHeroCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const card = imageCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1200px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
  };

  const handleHeroCardLeave = () => {
    const card = imageCardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[94vh] pt-24 md:pt-28 pb-14 md:pb-20 overflow-hidden bg-gradient-to-br from-[#FFF9F2] via-[#FFF9F2] to-[#F4DCE1]/65 flex items-center"
    >
      <ThreePetalsStage
        scrollVelocityRef={scrollVelocityRef}
        className="absolute inset-0 z-0 opacity-95"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        className="hidden lg:block absolute left-10 bottom-16 w-12 h-12 text-[#D98C9B]/35 animate-petal-slow pointer-events-none z-10"
      >
        <path
          d="M40 8C56 18 68 38 62 56C56 72 34 74 22 62C10 50 18 22 40 8Z"
          fill="currentColor"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        className="hidden lg:block absolute right-[44%] top-28 w-8 h-8 text-[#87977A]/30 animate-petal-drift pointer-events-none z-10"
      >
        <path
          d="M40 10C58 18 66 44 54 60C42 74 22 66 18 48C14 30 24 18 40 10Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div
            ref={copyColRef}
            className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-10 will-change-transform"
          >
            <p
              ref={kickerRef}
              className="text-xs tracking-[0.22em] uppercase text-[#642E3A] font-medium mb-5"
            >
              Bespoke Botanical Atelier · Morning Harvest
            </p>

            <SplitText
              as="h1"
              text="Flowers That Speak Without Words"
              ready={ready}
              delay={0.18}
              stagger={0.075}
              className="font-serif-display text-[clamp(2.85rem,5.2vw,5.15rem)] leading-[0.98] tracking-[-0.02em] font-medium text-[#292522] max-w-xl"
            />

            <div
              ref={dividerRef}
              className="mt-6 w-24 h-[1px] bg-[#642E3A]/45 will-change-transform"
            />

            <p
              ref={subtitleRef}
              className="mt-6 text-base md:text-lg text-[#544A43] leading-relaxed max-w-md"
            >
              Bringing beauty, emotion, and nature together. Hand-tied daily with velvet garden
              roses, Casablanca lilies, and silver eucalyptus.
            </p>

            <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-6">
              <MagneticButton
                type="button"
                onClick={onExploreClick}
                className="px-7 py-4 min-h-[48px] rounded-full bg-[#642E3A] text-[#FFF9F2] text-sm font-medium tracking-wide inline-flex items-center gap-2.5 hover:bg-[#4F222D] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#642E3A]"
              >
                <span>Explore Our Collection</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <button
                type="button"
                onClick={onStoryClick}
                className="py-2 text-sm font-medium text-[#292522] hover:text-[#642E3A] border-b border-[#292522]/30 hover:border-[#642E3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Watch the Bouquet Story
              </button>
            </div>

            <div
              ref={metricsRef}
              className="mt-12 pt-8 border-t border-[#292522]/10 grid grid-cols-3 gap-6 max-w-lg"
            >
              <div>
                <p className="font-serif-display text-2xl md:text-3xl text-[#292522] tabular-nums">
                  6 AM
                </p>
                <p className="mt-1 text-xs text-[#6C625B]">Grower Stem Selection</p>
              </div>
              <div>
                <p className="font-serif-display text-2xl md:text-3xl text-[#292522] tabular-nums">
                  7–10 Days
                </p>
                <p className="mt-1 text-xs text-[#6C625B]">Conditioned Vase Life</p>
              </div>
              <div>
                <p className="font-serif-display text-2xl md:text-3xl text-[#292522] tabular-nums">
                  Same Day
                </p>
                <p className="mt-1 text-xs text-[#6C625B]">Hand-Delivered Care</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-stretch">
            <div
              ref={imageCardRef}
              onMouseMove={handleHeroCardMove}
              onMouseLeave={handleHeroCardLeave}
              className="group relative w-full min-h-[420px] lg:min-h-[600px] rounded-[2rem] overflow-hidden bg-[#F4DCE1]/50 border border-[#292522]/8 shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            >
              <div ref={imageWrapRef} className="w-full h-full will-change-transform">
                <img
                  src="/images/editorial/hero-bouquet.webp"
                  alt="Signature Fresh Flowers hand-tied bouquet of pink roses, white lilies, and blush silk ribbon"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#292522]/55 via-[#292522]/15 to-transparent" />
              <div
                ref={badgeOverlayRef}
                className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#FFF9F2]"
              >
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase opacity-90">
                    Signature Edition
                  </p>
                  <p className="font-serif-display text-2xl font-medium">
                    Pink Rose &amp; White Lily Bouquet
                  </p>
                </div>
                <span className="text-sm font-medium tabular-nums opacity-95">$88</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
