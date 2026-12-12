import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, Plus, Minus, Ticket, Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getSubtotal, getTax, getTotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'MEENAKSHI10' || code === 'FESTIVEGOLD') {
      const discount = Math.round(getSubtotal() * 0.10);
      setAppliedDiscount(discount);
      setPromoSuccess(`Promo code applied! 10% discount of ₹${discount.toLocaleString('en-IN')} added.`);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try MEENAKSHI10.');
      setPromoSuccess('');
    }
  };

  const activeSubtotal = getSubtotal() - appliedDiscount;
  const activeTax = Math.round(activeSubtotal * 0.05);
  const activeTotal = activeSubtotal + activeTax;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center font-sans">
        <ShoppingBag className="mx-auto h-16 w-16 text-brand-gold mb-6" />
        <h2 className="font-serif text-2xl font-bold text-brand-burgundy uppercase">Your Bag is Empty</h2>
        <p className="text-sm text-brand-charcoal/60 mt-2 font-light max-w-sm mx-auto">
          Add classic pure silk sarees, bridal lehengas, or salwar suits to start weaving your story.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block px-8 py-3.5 bg-brand-burgundy hover:bg-brand-gold text-brand-cream hover:text-brand-charcoal font-bold uppercase tracking-wider text-xs rounded transition-all duration-300"
        >
          Explore Handlooms
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-burgundy uppercase border-b border-brand-gold/15 pb-4 mb-8">
        Shopping Bag
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Cart items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {cartItems.map((item) => {
              const activePrice = item.product.discountPrice || item.product.price;
              return (
                <motion.div
                  key={item.product.id}
                  layout
                  exit={{ opacity: 0, y: -25 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-lg p-4 border border-brand-gold/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="h-20 w-16 object-cover rounded border border-brand-gold/10"
                    />
                    <div className="min-w-0">
                      <h3 className="font-serif font-bold text-brand-charcoal hover:text-brand-burgundy transition-colors text-sm sm:text-base truncate max-w-[200px] sm:max-w-xs">
                        <Link to={`/product/${item.product.id}`}>{item.product.name}</Link>
                      </h3>
                      <p className="text-xs text-brand-charcoal/50 uppercase tracking-wider mt-0.5">{item.product.subCategory}</p>
                      
                      <div className="flex items-baseline space-x-2 mt-1">
                        <span className="text-sm font-semibold text-brand-burgundy">
                          ₹{activePrice.toLocaleString('en-IN')}
                        </span>
                        {item.product.discountPrice && (
                          <span className="text-[11px] text-brand-charcoal/40 line-through">
                            ₹{item.product.price.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quantity Controls & Total Item Price */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <div className="flex items-center border border-brand-gold/20 rounded bg-white">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1.5 text-brand-charcoal/60 hover:text-brand-burgundy cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold text-brand-charcoal">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1.5 text-brand-charcoal/60 hover:text-brand-burgundy cursor-pointer"
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[70px]">
                      <span className="text-sm font-bold text-brand-charcoal">
                        ₹{(activePrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-brand-charcoal/30 hover:text-brand-burgundy p-1 cursor-pointer transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right Column: Checkout Summary */}
        <div className="space-y-6">
          {/* Promo code block */}
          <div className="bg-white rounded-lg p-6 border border-brand-gold/10 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-charcoal/80 mb-4 flex items-center gap-1.5">
              <Ticket className="h-4 w-4 text-brand-gold" />
              <span>Promo Code</span>
            </h3>
            
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. MEENAKSHI10"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-grow px-3 py-2 border border-brand-gold/20 rounded focus:outline-none focus:border-brand-burgundy text-xs bg-white uppercase"
              />
              <button
                type="submit"
                className="bg-brand-burgundy hover:bg-brand-burgundy/90 text-white px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-all cursor-pointer"
              >
                Apply
              </button>
            </form>

            {promoError && (
              <p className="text-[11px] text-red-500 font-medium mt-2 flex items-center gap-1">
                <AlertCircle className="h-3 w-3 flex-shrink-0" />
                <span>{promoError}</span>
              </p>
            )}
            {promoSuccess && (
              <p className="text-[11px] text-brand-emerald font-medium mt-2 flex items-center gap-1">
                <Check className="h-3.5 w-3.5 flex-shrink-0" />
                <span>{promoSuccess}</span>
              </p>
            )}
          </div>

          {/* Cart Breakdown */}
          <div className="bg-white rounded-lg p-6 border border-brand-gold/10 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-brand-burgundy uppercase border-b border-brand-gold/15 pb-2 tracking-wide">
              Bag Summary
            </h3>

            <div className="space-y-2.5 text-sm text-brand-charcoal/70">
              <div className="flex justify-between">
                <span>Bag Subtotal</span>
                <span>₹{getSubtotal().toLocaleString('en-IN')}</span>
              </div>
              
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-brand-emerald font-semibold">
                  <span>Special Discount (10%)</span>
                  <span>- ₹{appliedDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated GST (5%)</span>
                <span>₹{activeTax.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-brand-emerald font-semibold uppercase tracking-wider text-xs">FREE</span>
              </div>
            </div>

            <div className="h-[1px] bg-brand-gold/15 my-2" />

            <div className="flex justify-between items-baseline font-bold text-brand-charcoal">
              <span className="text-sm uppercase tracking-wide">Grand Total</span>
              <span className="text-xl sm:text-2xl text-brand-burgundy">
                ₹{activeTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <Link
              to="/checkout"
              state={{ discount: appliedDiscount }}
              className="mt-6 w-full py-3.5 bg-brand-burgundy hover:bg-brand-burgundy/90 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors duration-300 shadow-md text-center block cursor-pointer"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
