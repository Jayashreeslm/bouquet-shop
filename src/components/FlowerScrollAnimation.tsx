import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TOTAL_FLOWER_FRAMES } from '../hooks/useFlowerSequence';

gsap.registerPlugin(ScrollTrigger);

interface FlowerScrollAnimationProps {
  imagesRef: React.MutableRefObject<(HTMLImageElement | null)[]>;
  firstFrameReady: boolean;
}

const CHAPTERS = [
  {
    step: '01',
    title: 'Every Flower Has a Story',
    caption: 'Raw stems, morning-cut blush roses, Casablanca lilies, and silver eucalyptus laid on warm oak.',
  },
  {
    step: '02',
    title: 'Nature Creates. We Curate.',
    caption: 'Each stem is stripped, spiraled by hand, and nestled in translucent blush linen.',
  },
  {
    step: '03',
    title: 'Beauty, Arranged to Perfection.',
    caption: 'Finished with a double-faced satin ribbon — ready to speak without words.',
  },
];

export function FlowerScrollAnimation({ imagesRef, firstFrameReady }: FlowerScrollAnimationProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageCardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  const targetProgressRef = useRef(0);
  const smoothedProgressRef = useRef(0);
  const lastRenderedFloatRef = useRef(-1);
  const rafLoopRef = useRef<number | null>(null);

  const [displayFrame, setDisplayFrame] = useState(1);
  const [activeChapter, setActiveChapter] = useState(0);

  // Resolve nearest loaded image frame so no blank frame or flicker ever occurs
  const resolveFrameImage = (index: number): HTMLImageElement | null => {
    const images = imagesRef.current;
    const clamped = Math.max(0, Math.min(TOTAL_FLOWER_FRAMES - 1, index));
    const exact = images[clamped];
    if (exact && exact.complete && exact.naturalWidth > 0) return exact;

    for (let offset = 1; offset < TOTAL_FLOWER_FRAMES; offset += 1) {
      const prev = images[clamped - offset];
      if (prev && prev.complete && prev.naturalWidth > 0) return prev;
      const next = images[clamped + offset];
      if (next && next.complete && next.naturalWidth > 0) return next;
    }
    return null;
  };

  // Sub-frame crossfade blending renderer for silky-smooth liquid progression across all 30 frames
  const drawInterpolatedFrame = (floatFrame: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const baseIdx = Math.floor(floatFrame);
    const nextIdx = Math.min(TOTAL_FLOWER_FRAMES - 1, baseIdx + 1);
    const blend = floatFrame - baseIdx;

    const imgA = resolveFrameImage(baseIdx);
    const imgB = resolveFrameImage(nextIdx);
    if (!imgA) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    if (cssWidth === 0 || cssHeight === 0) return;

    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const drawImageAspect = (img: HTMLImageElement, alpha: number) => {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = cssWidth / cssHeight;

      let drawW = cssWidth;
      let drawH = cssHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > boxRatio) {
        drawW = cssWidth;
        drawH = cssWidth / imgRatio;
        offsetY = (cssHeight - drawH) / 2;
      } else {
        drawH = cssHeight;
        drawW = cssHeight * imgRatio;
        offsetX = (cssWidth - drawW) / 2;
      }

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    drawImageAspect(imgA, 1);
    if (imgB && imgB !== imgA && blend > 0.01) {
      drawImageAspect(imgB, blend);
    }
    ctx.globalAlpha = 1;
  };

  // Initial draw once frame 1 loads + resize handling
  useEffect(() => {
    if (firstFrameReady) {
      drawInterpolatedFrame(smoothedProgressRef.current * (TOTAL_FLOWER_FRAMES - 1));
    }

    const handleResize = () => {
      drawInterpolatedFrame(smoothedProgressRef.current * (TOTAL_FLOWER_FRAMES - 1));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [firstFrameReady]);

  // Continuous silky exponential-damping loop for sub-frame video smoothness
  useEffect(() => {
    let active = true;
    let lastShownFrame = 1;

    const tick = () => {
      if (!active) return;

      const diff = targetProgressRef.current - smoothedProgressRef.current;
      if (Math.abs(diff) > 0.00025) {
        smoothedProgressRef.current += diff * 0.16;
      } else {
        smoothedProgressRef.current = targetProgressRef.current;
      }

      const floatFrame = smoothedProgressRef.current * (TOTAL_FLOWER_FRAMES - 1);
      if (Math.abs(floatFrame - lastRenderedFloatRef.current) > 0.002) {
        lastRenderedFloatRef.current = floatFrame;
        drawInterpolatedFrame(floatFrame);

        const rounded = Math.min(TOTAL_FLOWER_FRAMES, Math.max(1, Math.round(floatFrame) + 1));
        if (rounded !== lastShownFrame) {
          lastShownFrame = rounded;
          setDisplayFrame(rounded);
        }
      }

      rafLoopRef.current = requestAnimationFrame(tick);
    };

    rafLoopRef.current = requestAnimationFrame(tick);
    return () => {
      active = false;
      if (rafLoopRef.current !== null) {
        cancelAnimationFrame(rafLoopRef.current);
      }
    };
  }, []);

  // GSAP ScrollTrigger pinned sequence & text overlays + subtle scale breathing
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      targetProgressRef.current = 0;
      smoothedProgressRef.current = 0;
      drawInterpolatedFrame(0);
      return;
    }

    const ctx = gsap.context(() => {
      textRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          opacity: idx === 0 ? 1 : 0,
          y: idx === 0 ? 0 : 32,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2800',
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            targetProgressRef.current = p;

            if (p < 0.34) setActiveChapter(0);
            else if (p < 0.68) setActiveChapter(1);
            else setActiveChapter(2);
          },
        },
      });

      // Subtle 3D-feel scale growth of the bouquet stage as it comes together
      if (stageCardRef.current) {
        tl.fromTo(
          stageCardRef.current,
          { scale: 0.95 },
          { scale: 1.02, duration: 1, ease: 'none' },
          0,
        );
      }

      // Text Overlay 1: visible 0 -> 0.24, fades out smoothly by 0.34
      if (textRefs.current[0]) {
        tl.to(textRefs.current[0], { opacity: 0, y: -28, duration: 0.12, ease: 'power2.inOut' }, 0.23);
      }

      // Text Overlay 2: enters 0.32 -> 0.44, stays until 0.58, fades out by 0.68
      if (textRefs.current[1]) {
        tl.fromTo(
          textRefs.current[1],
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' },
          0.32,
        ).to(textRefs.current[1], { opacity: 0, y: -28, duration: 0.12, ease: 'power2.inOut' }, 0.58);
      }

      // Text Overlay 3: enters 0.66 -> 0.80, stays visible at end
      if (textRefs.current[2]) {
        tl.fromTo(
          textRefs.current[2],
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.15, ease: 'power2.out' },
          0.66,
        );
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  // Subtle interactive 3D tilt on pointer move over the canvas frame
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = stageCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1200px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg)`;
  };

  const handleStageMouseLeave = () => {
    const el = stageCardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section
      id="floral-story"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#F7ECEB]/75 border-y border-[#292522]/8 flex items-center py-8 md:py-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto w-full px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Narrative Stage */}
          <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col justify-center">
            <div className="flex items-center justify-between border-b border-[#292522]/12 pb-4 mb-7">
              <span className="text-xs tracking-[0.2em] uppercase text-[#642E3A] font-medium">
                The Atelier Craft
              </span>
              <span className="text-xs font-medium text-[#6C625B] tabular-nums">
                Frame {String(displayFrame).padStart(2, '0')} / {TOTAL_FLOWER_FRAMES}
              </span>
            </div>

            <div className="relative min-h-[190px] md:min-h-[230px]">
              {CHAPTERS.map((chapter, idx) => (
                <div
                  key={chapter.step}
                  ref={(el) => {
                    textRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 flex flex-col justify-start"
                >
                  <span className="text-xs tracking-[0.22em] text-[#87977A] font-medium mb-3">
                    Chapter {chapter.step}
                  </span>
                  <h2 className="font-serif-display text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.03] font-medium text-[#292522] text-balance">
                    {chapter.title}
                  </h2>
                  <p className="mt-4 text-base text-[#544A43] leading-relaxed max-w-sm">
                    {chapter.caption}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#292522]/10">
              <div className="w-full h-[2px] bg-[#292522]/10 overflow-hidden">
                <div
                  className="h-full bg-[#642E3A] transition-transform duration-100 ease-out origin-left"
                  style={{
                    transform: `scaleX(${displayFrame / TOTAL_FLOWER_FRAMES})`,
                  }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[#6C625B]">
                <span className={activeChapter === 0 ? 'text-[#642E3A] font-medium' : ''}>
                  01 · Stem Selection
                </span>
                <span className={activeChapter === 1 ? 'text-[#642E3A] font-medium' : ''}>
                  02 · Hand Spiral
                </span>
                <span className={activeChapter === 2 ? 'text-[#642E3A] font-medium' : ''}>
                  03 · Satin Finish
                </span>
              </div>
            </div>
          </div>

          {/* Right Centerpiece: Larger, Silky-Smooth 30-Frame Interpolated Canvas Stage */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex items-center justify-center">
            <div
              ref={stageCardRef}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className="relative w-full max-w-[500px] sm:max-w-[540px] lg:max-w-[580px] xl:max-w-[620px] h-[64vh] sm:h-[74vh] lg:h-[86vh] aspect-[9/16] rounded-[2rem] overflow-hidden bg-[#EFE2DB] border border-[#292522]/10 shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            >
              <canvas
                ref={canvasRef}
                aria-label="Cinematic scroll sequence showing the hand-crafting of a Fresh Flowers rose and lily bouquet across 30 frames"
                className="w-full h-full block"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#292522]/10 rounded-[2rem]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
