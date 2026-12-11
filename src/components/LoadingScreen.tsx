import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  ready: boolean;
  progress: number;
  onRevealStart?: () => void;
  onComplete?: () => void;
}

export function LoadingScreen({
  ready,
  progress,
  onRevealStart,
  onComplete,
}: LoadingScreenProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const creamCurtainRef = useRef<HTMLDivElement | null>(null);
  const blushCurtainRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const emblemRef = useRef<SVGSVGElement | null>(null);

  const [dismissed, setDismissed] = useState(false);
  const [smoothPct, setSmoothPct] = useState(0);
  const targetPctRef = useRef(0);
  const currentPctRef = useRef(0);
  const exitStartedRef = useRef(false);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  targetPctRef.current = ready ? 100 : Math.max(progress, 18);

  // Smooth RAF percentage counter
  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const diff = targetPctRef.current - currentPctRef.current;
      currentPctRef.current += diff * 0.16;
      if (Math.abs(diff) < 0.35) {
        currentPctRef.current = targetPctRef.current;
      }
      setSmoothPct(Math.round(currentPctRef.current));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Gentle botanical emblem entrance on mount
  useEffect(() => {
    const emblem = emblemRef.current;
    if (!emblem) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        emblem,
        { scale: 0.82, opacity: 0, rotate: -12 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.7, ease: 'power3.out' },
      );
    }, emblem);

    return () => ctx.revert();
  }, []);

  // Two-layer silk curtain reveal once ready (or safety fallback timeout)
  useEffect(() => {
    const triggerExit = () => {
      if (exitStartedRef.current) return;
      exitStartedRef.current = true;

      const cream = creamCurtainRef.current;
      const blush = blushCurtainRef.current;
      const content = contentRef.current;
      if (!cream || !blush || !content) {
        onRevealStartRef.current?.();
        setDismissed(true);
        onCompleteRef.current?.();
        return;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onRevealStartRef.current?.();
        setDismissed(true);
        onCompleteRef.current?.();
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
          onCompleteRef.current?.();
        },
      });

      tl.to(content, {
        y: -26,
        opacity: 0,
        scale: 0.96,
        duration: 0.42,
        ease: 'power3.in',
      })
        .call(() => {
          onRevealStartRef.current?.();
        }, undefined, '-=0.05')
        .to(
          cream,
          {
            yPercent: -100,
            duration: 0.88,
            ease: 'power4.inOut',
          },
          '-=0.1',
        )
        .to(
          blush,
          {
            yPercent: -100,
            duration: 0.92,
            ease: 'power4.inOut',
          },
          '-=0.76',
        );
    };

    if (ready) {
      const t = window.setTimeout(triggerExit, 520);
      return () => clearTimeout(t);
    }

    const fallback = window.setTimeout(triggerExit, 1650);
    return () => clearTimeout(fallback);
  }, [ready]);

  if (dismissed) return null;

  return (
    <div
      ref={wrapperRef}
      aria-live="polite"
      className="fixed inset-0 z-50 pointer-events-none"
    >
      {/* Trailing blush rose silk veil */}
      <div
        ref={blushCurtainRef}
        className="absolute inset-0 bg-[#F4DCE1] will-change-transform"
      />

      {/* Primary warm cream silk veil */}
      <div
        ref={creamCurtainRef}
        className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFF9F2] will-change-transform"
      >
        <div ref={contentRef} className="flex flex-col items-center gap-5 px-6 text-center">
          {/* Blooming multi-petal botanical crest */}
          <svg
            ref={emblemRef}
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="w-12 h-12 text-[#D98C9B]"
          >
            <path
              d="M32 10C40 18 46 28 42 39C38 47 26 47 22 39C18 28 24 18 32 10Z"
              fill="currentColor"
              fillOpacity="0.28"
            />
            <path
              d="M18 20C27 21 35 28 34 38C33 45 24 47 19 41C14 35 13 26 18 20Z"
              fill="currentColor"
              fillOpacity="0.22"
            />
            <path
              d="M46 20C37 21 29 28 30 38C31 45 40 47 45 41C50 35 51 26 46 20Z"
              fill="currentColor"
              fillOpacity="0.22"
            />
            <path
              d="M32 14C36 22 37 31 34 40C33 44 31 44 30 40C27 31 28 22 32 14Z"
              stroke="#642E3A"
              strokeWidth="1.25"
              fill="none"
            />
            <path
              d="M32 42V54"
              stroke="#87977A"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </svg>

          <span className="font-serif-display text-3xl md:text-5xl tracking-[0.18em] text-[#292522] font-medium">
            FRESH FLOWERS
          </span>

          <div className="w-56 h-[1.5px] bg-[#292522]/12 overflow-hidden rounded-full">
            <div
              className="h-full bg-[#642E3A] origin-left will-change-transform"
              style={{ transform: `scaleX(${Math.max(0.08, smoothPct / 100)})` }}
            />
          </div>

          <span className="text-xs tracking-[0.22em] text-[#6C625B] tabular-nums">
            Unfolding the Atelier · {smoothPct}%
          </span>
        </div>
      </div>
    </div>
  );
}
