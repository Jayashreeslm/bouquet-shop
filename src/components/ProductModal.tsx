import { useEffect, useState } from 'react';
import { Heart, X } from 'lucide-react';
import { FloralProduct } from '../data/products';

interface ProductModalProps {
  product: FloralProduct | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: FloralProduct, sizeIndex: number) => void;
}

export function ProductModal({
  product,
  isSaved,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductModalProps) {
  const [sizeIndex, setSizeIndex] = useState(0);

  useEffect(() => {
    setSizeIndex(0);
  }, [product?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!product) return null;

  const selectedSize = product.sizes[sizeIndex] || product.sizes[0];
  const computedPrice = Math.round(product.price * selectedSize.multiplier);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#292522]/65 flex items-center justify-center p-4 md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-[#FFF9F2] rounded-[1.75rem] overflow-hidden border border-[#292522]/12 shadow-2xl grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close bouquet details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FFF9F2]/92 text-[#292522] flex items-center justify-center hover:text-[#642E3A] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:col-span-6 bg-[#F4DCE1]/40 aspect-[4/5] md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#6C625B] mb-2">
              {product.collectionLabel} · {product.note}
            </p>

            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif-display text-3xl font-medium text-[#292522]">
                {product.name}
              </h3>
              <span className="font-serif-display text-2xl font-medium text-[#642E3A] tabular-nums">
                ${computedPrice}
              </span>
            </div>

            <p className="mt-3 text-sm text-[#544A43] leading-relaxed">{product.description}</p>

            <div className="mt-6">
              <p className="text-xs tracking-[0.16em] uppercase text-[#6C625B] font-medium mb-2.5">
                Arrangement Size
              </p>
              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((size, idx) => (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSizeIndex(idx)}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      sizeIndex === idx
                        ? 'border-[#642E3A] bg-[#F4DCE1]/45 text-[#292522]'
                        : 'border-[#292522]/12 bg-[#FFFDF9] text-[#544A43] hover:border-[#292522]/30'
                    }`}
                  >
                    <p className="text-xs font-semibold">{size.label}</p>
                    <p className="text-[11px] text-[#6C625B] tabular-nums mt-0.5">{size.stems}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#292522]/10">
              <p className="text-xs tracking-[0.16em] uppercase text-[#6C625B] font-medium mb-2">
                Botanical Composition
              </p>
              <p className="text-sm text-[#453D37]">{product.stems.join(' · ')}</p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, sizeIndex);
                onClose();
              }}
              className="flex-1 py-3.5 px-6 rounded-full bg-[#642E3A] text-[#FFF9F2] text-sm font-medium hover:bg-[#4F222D] transition-colors cursor-pointer"
            >
              Add to Bag · ${computedPrice}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isSaved ? 'Remove from saved blooms' : 'Save bouquet'}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#642E3A] text-[#FFF9F2] border-[#642E3A]'
                  : 'border-[#292522]/15 text-[#292522] hover:border-[#642E3A] hover:text-[#642E3A]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
