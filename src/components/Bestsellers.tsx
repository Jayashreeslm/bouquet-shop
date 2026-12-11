import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Plus, Check } from 'lucide-react';
import { PRODUCTS, FloralProduct } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { SplitText } from './ui/SplitText';
import { TiltedCard } from './ui/TiltedCard';

gsap.registerPlugin(ScrollTrigger);

interface BestsellersProps {
  activeCollection: string;
  onFilterChange: (collectionId: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: FloralProduct, sizeIndex?: number) => void;
  onQuickView: (product: FloralProduct) => void;
}

export function Bestsellers({
  activeCollection,
  onFilterChange,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}: BestsellersProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const visibleProducts =
    activeCollection === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.collectionId === activeCollection);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ff-products-grid',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ff-products-grid',
            start: 'top 86%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleAdd = (product: FloralProduct) => {
    onAddToCart(product, 0);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="bestsellers" ref={sectionRef} className="py-20 md:py-28 bg-[#FFF9F2]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#292522]/10 pb-8 mb-10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#642E3A] font-medium mb-3">
              Botanical Menu · 12 Curated Varieties
            </p>
            <SplitText
              as="h2"
              text="Our Most Loved Blooms"
              triggerOnScroll
              className="font-serif-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.05] font-medium text-[#292522]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter bouquets by collection"
            className="flex flex-wrap items-center gap-1.5 bg-[#F4ECE6] p-1 rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCollection === 'all'}
              onClick={() => onFilterChange('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCollection === 'all'
                  ? 'bg-[#FFF9F2] text-[#642E3A] shadow-sm'
                  : 'text-[#544A43] hover:text-[#292522]'
              }`}
            >
              All Varieties ({PRODUCTS.length})
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={activeCollection === col.id}
                onClick={() => onFilterChange(col.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCollection === col.id
                    ? 'bg-[#FFF9F2] text-[#642E3A] shadow-sm'
                    : 'text-[#544A43] hover:text-[#292522]'
                }`}
              >
                {col.title}
              </button>
            ))}
          </div>
        </div>

        <div className="ff-products-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
          {visibleProducts.map((product) => {
            const isSaved = wishlistIds.includes(product.id);
            const justAdded = recentlyAddedId === product.id;

            return (
              <TiltedCard key={product.id} maxTilt={4} className="ff-product-card group">
                <article className="h-full flex flex-col bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#292522]/8 transition-shadow duration-300 group-hover:shadow-md">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#F4DCE1]/40">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Inspect ${product.name}`}
                      className="block w-full h-full text-left cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-106 will-change-transform"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isSaved
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      aria-pressed={isSaved}
                      className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer border hover:scale-105 ${
                        isSaved
                          ? 'bg-[#642E3A] text-[#FFF9F2] border-[#642E3A]'
                          : 'bg-[#FFF9F2]/92 text-[#292522] border-[#292522]/10 hover:text-[#642E3A]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6C625B] mb-2">
                        <span>{product.collectionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.note}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onQuickView(product)}
                          className="text-left font-serif-display text-2xl font-medium text-[#292522] hover:text-[#642E3A] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <span className="text-base font-semibold text-[#292522] tabular-nums shrink-0">
                          ${product.price}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-[#544A43] leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#292522]/8 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="text-xs font-medium text-[#6C625B] hover:text-[#292522] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Stem Details
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`px-4 py-2.5 min-h-[40px] rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:scale-[1.03] ${
                          justAdded
                            ? 'bg-[#87977A] text-[#FFF9F2]'
                            : 'bg-[#642E3A] text-[#FFF9F2] hover:bg-[#4F222D]'
                        }`}
                      >
                        {justAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </TiltedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
