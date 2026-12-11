import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/products';
import { SplitText } from './ui/SplitText';

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ff-testimonial-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ff-testimonials-grid',
            start: 'top 84%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#F7ECEB]/60 border-y border-[#292522]/8"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#292522]/10 pb-8 mb-12">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#642E3A] font-medium mb-3">
              Client Notes
            </p>
            <SplitText
              as="h2"
              text="Words From Our Customers"
              triggerOnScroll
              className="font-serif-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.05] font-medium text-[#292522]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer testimonial"
              className="w-11 h-11 rounded-full border border-[#292522]/15 bg-[#FFF9F2] text-[#292522] flex items-center justify-center hover:border-[#642E3A] hover:text-[#642E3A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium text-[#6C625B] tabular-nums px-2">
              0{activeIndex + 1} / 0{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer testimonial"
              className="w-11 h-11 rounded-full border border-[#292522]/15 bg-[#FFF9F2] text-[#292522] flex items-center justify-center hover:border-[#642E3A] hover:text-[#642E3A] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3-card editorial grid on desktop with highlighted carousel focus */}
        <div className="ff-testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8">
          {TESTIMONIALS.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <article
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`ff-testimonial-card flex flex-col justify-between p-7 md:p-8 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isHighlighted
                    ? 'bg-[#FFFDF9] border-[#642E3A]/35 shadow-md -translate-y-1'
                    : 'bg-[#FFF9F2]/80 border-[#292522]/8 hover:bg-[#FFFDF9]'
                }`}
              >
                <div>
                  <span className="font-serif-display text-4xl leading-none text-[#D98C9B]">
                    &ldquo;
                  </span>
                  <blockquote className="mt-3 text-sm md:text-base text-[#3D3530] leading-[1.75]">
                    {item.quote}
                  </blockquote>
                </div>

                <div className="mt-8 pt-5 border-t border-[#292522]/10">
                  <p className="font-serif-display text-xl font-medium text-[#292522]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6C625B]">{item.role}</p>
                  <p className="mt-2 text-xs text-[#642E3A] font-medium">{item.occasion}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
