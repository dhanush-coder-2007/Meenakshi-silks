import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Calendar, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderInfo = location.state?.orderInfo;

  // Trigger confetti on mount
  useEffect(() => {
    // Confetti pop
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Confetti colours (Red, Gold, White)
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#600010', '#d4af37', '#ffffff'] });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#600010', '#d4af37', '#ffffff'] });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  // Fallback if no order info is present (direct visit to page)
  if (!orderInfo) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center font-sans">
        <CheckCircle2 className="mx-auto h-16 w-16 text-brand-gold mb-4" />
        <h2 className="font-serif text-2xl font-bold text-brand-burgundy uppercase">Order Complete</h2>
        <p className="text-sm text-slate-500 mt-2">Thank you for shopping with Meenakshi Silks.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block px-6 py-2.5 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  // Delivery date estimate: 4 days from now
  const estDate = new Date();
  estDate.setDate(estDate.getDate() + 4);
  const formattedEstDate = estDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 font-sans">
      <div className="bg-white border border-brand-gold/15 rounded-xl p-8 sm:p-12 shadow-lg text-center space-y-8 relative overflow-hidden">
        {/* Decorative Gold Elements */}
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-brand-gold/5 rounded-full border border-brand-gold/10" />
        <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-brand-burgundy/5 rounded-full border border-brand-burgundy/10" />

        {/* Celebration Header */}
        <div className="space-y-4">
          <div className="mx-auto h-16 w-16 rounded-full bg-brand-gold/10 flex items-center justify-center border border-brand-gold/30">
            <CheckCircle2 className="h-10 w-10 text-brand-burgundy" />
          </div>
          
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold block">
            Purchase Confirmed
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-brand-burgundy uppercase tracking-wide leading-snug">
            Your Order is Woven!
          </h1>
          <p className="text-sm text-brand-charcoal/70 font-light max-w-md mx-auto leading-relaxed">
            Thank you for choosing Meenakshi Silks. Your payment is complete, and our master craftsmen are preparing your handloomed piece for shipment.
          </p>
        </div>

        {/* Order Details Panel */}
        <div className="bg-brand-cream/40 border border-brand-gold/10 rounded-lg p-5 sm:p-6 text-left text-sm space-y-4 max-w-xl mx-auto">
          <div className="flex justify-between items-center border-b border-brand-gold/10 pb-3 font-semibold text-xs uppercase tracking-wider text-brand-charcoal/70">
            <span>Order Reference</span>
            <span className="text-brand-burgundy text-sm font-bold font-sans">{orderInfo.orderId}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-charcoal/50 block">Recipient:</span>
              <span className="font-medium text-brand-charcoal">{orderInfo.customerName}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-charcoal/50 block">Payment Method:</span>
              <span className="font-medium text-brand-charcoal">{orderInfo.paymentMethod}</span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-charcoal/50 block">Shipping To:</span>
              <span className="font-light text-brand-charcoal/80 block leading-relaxed">{orderInfo.address}</span>
            </div>
            <div className="sm:col-span-2 border-t border-brand-gold/5 pt-3 flex justify-between items-baseline font-bold text-brand-charcoal">
              <span className="text-xs uppercase tracking-wide">Paid Amount</span>
              <span className="text-base text-brand-burgundy">₹{orderInfo.total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Delivery Timelines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto pt-4 text-left">
          <div className="flex items-start space-x-3 p-4 bg-white border border-brand-gold/10 rounded-lg">
            <Calendar className="h-6 w-6 text-brand-gold flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-brand-charcoal block uppercase tracking-wider">Estimated Delivery</span>
              <span className="text-xs text-brand-charcoal/80 font-light mt-0.5 block leading-relaxed">{formattedEstDate}</span>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-white border border-brand-gold/10 rounded-lg">
            <Truck className="h-6 w-6 text-brand-gold flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-brand-charcoal block uppercase tracking-wider">Insured Shipping</span>
              <span className="text-xs text-brand-charcoal/80 font-light mt-0.5 block leading-relaxed">
                Track link will be shared via SMS/Email ({orderInfo.email}) once shipped.
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
          <Link
            to="/shop"
            className="px-6 py-3.5 bg-brand-burgundy hover:bg-brand-gold hover:text-brand-charcoal text-white rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            onClick={() => navigate('/admin/orders')}
            className="px-6 py-3.5 border border-brand-burgundy text-brand-burgundy hover:bg-brand-burgundy/5 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Manage orders (Admin)
          </button>
        </div>
      </div>
    </div>
  );
}
