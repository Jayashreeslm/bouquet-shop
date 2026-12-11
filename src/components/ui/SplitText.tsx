import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
  ready?: boolean;
}

export function SplitText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.06,
  triggerOnScroll = false,
  ready = true,
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = el.querySelectorAll<HTMLElement>('.ff-split-word');

    if (prefersReducedMotion || words.length === 0) {
      gsap.set(words, { opacity: 1, yPercent: 0, rotateX: 0 });
      return;
    }

    if (!triggerOnScroll && !ready) {
      gsap.set(words, { yPercent: 115, opacity: 0, rotateX: -18 });
      return;
    }

    const ctx = gsap.context(() => {
      if (triggerOnScroll) {
        gsap.fromTo(
          words,
          { yPercent: 112, opacity: 0, rotateX: -14 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.95,
            stagger,
            delay,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          },
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 115, opacity: 0, rotateX: -18 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.05,
            stagger,
            delay,
            ease: 'power4.out',
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, triggerOnScroll, ready, text]);

  const wordList = text.split(' ');

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={`text-balance [perspective:800px] ${className}`}
    >
      {wordList.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.08em]"
        >
          <span className="ff-split-word inline-block origin-bottom will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
