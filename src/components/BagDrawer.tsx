import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, Trash2, X, Heart, ShoppingBag, Info } from 'lucide-react';
import { FloralProduct, PRODUCTS } from '../data/products';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  sizeLabel: string;
  stems: string;
  unitPrice: number;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  wishlistIds: string[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: FloralProduct, sizeIndex?: number) => void;
}

export function BagDrawer({
  open,
  onClose,
  cartItems,
  wishlistIds,
  onUpdateQty,
  onRemoveItem,
  onToggleWishlist,
  onAddToCart,
}: BagDrawerProps) {
  const [activeTab, setActiveTab] = useState<'bag' | 'wishlist'>('bag');
  const [showCheckoutNote, setShowCheckoutNote] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#292522]/45"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag and Saved Blooms"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FFF9F2] h-full flex flex-col border-l border-[#292522]/12 shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#292522]/10 flex items-center justify-between gap-4">
              <div role="tablist" className="flex items-center gap-1 bg-[#F4ECE6] p-1 rounded-lg">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'bag'}
                  onClick={() => setActiveTab('bag')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'bag'
                      ? 'bg-[#FFF9F2] text-[#642E3A] shadow-sm'
                      : 'text-[#544A43] hover:text-[#292522]'
                  }`}
                >
                  Bag ({cartItems.reduce((s, i) => s + i.quantity, 0)})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'wishlist'}
                  onClick={() => setActiveTab('wishlist')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'wishlist'
                      ? 'bg-[#FFF9F2] text-[#642E3A] shadow-sm'
                      : 'text-[#544A43] hover:text-[#292522]'
                  }`}
                >
                  Saved ({savedProducts.length})
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#292522] hover:text-[#642E3A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
              {activeTab === 'bag' ? (
                cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <ShoppingBag className="w-8 h-8 text-[#D98C9B] mb-4" />
                    <p className="font-serif-display text-2xl text-[#292522]">Your bag is empty</p>
                    <p className="mt-2 text-sm text-[#6C625B] max-w-xs">
                      Explore our morning-cut collections and add a hand-tied bouquet to begin.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-5">
                    {cartItems.map((item) => (
                      <li
                        key={item.key}
                        className="flex gap-4 pb-5 border-b border-[#292522]/8"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-20 h-24 rounded-xl object-cover bg-[#F4DCE1]/40 shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-serif-display text-lg font-medium text-[#292522] truncate">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Remove ${item.name}`}
                                className="text-[#6C625B] hover:text-[#642E3A] p-1 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-[#6C625B] mt-0.5">
                              {item.sizeLabel} · {item.stems}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-[#292522]/15 rounded-full">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="w-8 h-8 flex items-center justify-center text-[#292522] hover:text-[#642E3A] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label="Increase quantity"
                                className="w-8 h-8 flex items-center justify-center text-[#292522] hover:text-[#642E3A] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <span className="text-sm font-semibold text-[#292522] tabular-nums">
                              ${item.unitPrice * item.quantity}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              ) : savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart className="w-8 h-8 text-[#D98C9B] mb-4" />
                  <p className="font-serif-display text-2xl text-[#292522]">No saved blooms yet</p>
                  <p className="mt-2 text-sm text-[#6C625B] max-w-xs">
                    Tap the heart icon on any bouquet to keep your favorites in one place.
                  </p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {savedProducts.map((product) => (
                    <li
                      key={product.id}
                      className="flex gap-4 pb-5 border-b border-[#292522]/8"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-24 rounded-xl object-cover bg-[#F4DCE1]/40 shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-[#6C625B]">{product.collectionLabel}</p>
                          <h3 className="font-serif-display text-lg font-medium text-[#292522]">
                            {product.name}
                          </h3>
                          <p className="text-sm font-semibold text-[#292522] tabular-nums mt-0.5">
                            ${product.price}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 mt-3">
                          <button
                            type="button"
                            onClick={() => {
                              onAddToCart(product, 0);
                              setActiveTab('bag');
                            }}
                            className="px-3.5 py-1.5 rounded-full bg-[#642E3A] text-[#FFF9F2] text-xs font-medium hover:bg-[#4F222D] transition-colors cursor-pointer"
                          >
                            Move to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleWishlist(product.id)}
                            className="text-xs text-[#6C625B] hover:text-[#642E3A] cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {activeTab === 'bag' && cartItems.length > 0 && (
              <div className="p-6 border-t border-[#292522]/10 bg-[#FFFDF9] space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#544A43]">Subtotal</span>
                  <span className="font-serif-display text-2xl font-medium text-[#292522] tabular-nums">
                    ${subtotal}
                  </span>
                </div>

                {showCheckoutNote ? (
                  <div className="p-4 rounded-xl bg-[#F4DCE1]/45 border border-[#642E3A]/20 text-xs text-[#292522] leading-relaxed flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#642E3A] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#642E3A]">
                        Payment &amp; Fulfillment Integration Point
                      </p>
                      <p className="mt-1 text-[#544A43]">
                        Connect your Stripe Checkout Session or Shopify Storefront API endpoint here
                        to process live payments, delivery dates, and florist order dispatch.
                      </p>
                    </div>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={() => setShowCheckoutNote((prev) => !prev)}
                  className="w-full py-3.5 px-6 rounded-full bg-[#642E3A] text-[#FFF9F2] text-sm font-medium hover:bg-[#4F222D] transition-colors cursor-pointer"
                >
                  {showCheckoutNote ? 'Hide Integration Details' : 'Continue to Order Setup'}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
