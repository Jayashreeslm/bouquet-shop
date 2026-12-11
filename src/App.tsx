import { useCallback, useEffect, useRef, useState } from 'react';
import { useLenis } from './hooks/useLenis';
import { useFlowerSequence } from './hooks/useFlowerSequence';
import { FloralProduct } from './data/products';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FlowerScrollAnimation } from './components/FlowerScrollAnimation';
import { Collections } from './components/Collections';
import { About } from './components/About';
import { Bestsellers } from './components/Bestsellers';
import { BrandMessage } from './components/BrandMessage';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { BagDrawer, CartItem } from './components/BagDrawer';
import { ProductModal } from './components/ProductModal';

const CART_STORAGE_KEY = 'fresh_flowers_cart_v1';
const WISHLIST_STORAGE_KEY = 'fresh_flowers_wishlist_v1';

export default function App() {
  const scrollVelocityRef = useRef(0);
  const { scrollToSection } = useLenis((vel) => {
    scrollVelocityRef.current = vel;
  });

  const { imagesRef, progress, firstFrameReady } = useFlowerSequence();

  const [activeCollection, setActiveCollection] = useState<string>('all');
  const [heroReady, setHeroReady] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<FloralProduct | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota issues
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishlistIds]);

  const handleNavigate = useCallback(
    (target: string) => {
      scrollToSection(target, target === '#home' ? 0 : -68);
    },
    [scrollToSection],
  );

  const handleSelectCollection = useCallback(
    (collectionId: string) => {
      setActiveCollection(collectionId);
      scrollToSection('#bestsellers', -72);
    },
    [scrollToSection],
  );

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  }, []);

  const handleAddToCart = useCallback((product: FloralProduct, sizeIndex = 0) => {
    const size = product.sizes[sizeIndex] || product.sizes[0];
    const unitPrice = Math.round(product.price * size.multiplier);
    const key = `${product.id}__${size.label}`;

    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          sizeLabel: size.label,
          stems: size.stems,
          unitPrice,
          quantity: 1,
        },
      ];
    });
  }, []);

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FFF9F2] text-[#292522]">
      <LoadingScreen
        ready={firstFrameReady}
        progress={progress}
        onRevealStart={() => setHeroReady(true)}
      />

      <Navbar
        ready={heroReady}
        cartCount={totalCartCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero
          ready={heroReady}
          scrollVelocityRef={scrollVelocityRef}
          onExploreClick={() => handleNavigate('#collections')}
          onStoryClick={() => handleNavigate('#floral-story')}
        />

        <FlowerScrollAnimation imagesRef={imagesRef} firstFrameReady={firstFrameReady} />

        <Collections onSelectCollection={handleSelectCollection} />

        <About />

        <Bestsellers
          activeCollection={activeCollection}
          onFilterChange={setActiveCollection}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={setQuickViewProduct}
        />

        <BrandMessage />

        <Gallery />

        <Testimonials />

        <Newsletter />
      </main>

      <Footer onNavigate={handleNavigate} />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        cartItems={cartItems}
        wishlistIds={wishlistIds}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <ProductModal
        product={quickViewProduct}
        isSaved={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
