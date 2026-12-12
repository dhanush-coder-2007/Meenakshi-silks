import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Check, ShieldCheck, CreditCard, ChevronRight, User, MapPin, Smartphone } from 'lucide-react';

export default function Checkout() {
  const { cartItems, getSubtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve discount from location state if passed from Cart
  const discount = location.state?.discount || 0;

  // Checkout workflow step
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review

  // Form Fields
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'upi'
  });

  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateShipping = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      errors.phone = 'Enter a valid 10-digit Indian phone number';
    }
    if (!formData.address.trim()) errors.address = 'Street address is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.state.trim()) errors.state = 'State is required';
    if (!formData.pincode.trim()) {
      errors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
      errors.pincode = 'Enter a valid 6-digit pincode';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateShipping()) {
        setStep(2);
      }
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePlaceOrder = () => {
    // Generate a mock Order ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `MS-2026-${randomNum}`;
    
    const subtotal = getSubtotal() - discount;
    const tax = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + tax;

    // Capture order info to pass to Success Page
    const orderInfo = {
      orderId,
      customerName: formData.fullName,
      email: formData.email,
      address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
      total: grandTotal,
      paymentMethod: formData.paymentMethod === 'upi' ? 'UPI (PhonePe / GPay)' : 'Credit Card (Visa/Mastercard)'
    };

    // Clear cart and go to success
    clearCart();
    navigate('/order-success', { state: { orderInfo } });
  };

  const subtotal = getSubtotal() - discount;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  if (cartItems.length === 0 && step === 1) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center font-sans">
        <h2 className="font-serif text-2xl font-bold text-brand-burgundy">Your Bag is Empty</h2>
        <button
          onClick={() => navigate('/shop')}
          className="mt-6 px-6 py-2.5 bg-brand-burgundy text-white hover:bg-brand-gold rounded text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Explore Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      {/* Checkout Steps Header */}
      <div className="flex items-center justify-center space-x-2 sm:space-x-4 mb-10 border-b border-brand-gold/10 pb-6 max-w-2xl mx-auto">
        <button
          onClick={() => setStep(1)}
          className={`flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider cursor-pointer ${
            step >= 1 ? 'text-brand-burgundy' : 'text-slate-400'
          }`}
        >
          <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] ${
            step > 1 ? 'bg-brand-burgundy text-white' : 'bg-brand-gold/20 text-brand-burgundy border border-brand-gold/30'
          }`}>
            {step > 1 ? <Check className="h-3 w-3" /> : '1'}
          </span>
          <span>Shipping</span>
        </button>

        <ChevronRight className="h-4 w-4 text-slate-300" />

        <button
          onClick={() => step > 2 && setStep(2)}
          disabled={step < 2}
          className={`flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:cursor-not-allowed ${
            step >= 2 ? 'text-brand-burgundy' : 'text-slate-400'
          }`}
        >
          <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] ${
            step > 2 ? 'bg-brand-burgundy text-white' : 'bg-brand-gold/20 text-brand-burgundy border border-brand-gold/30'
          }`}>
            {step > 2 ? <Check className="h-3 w-3" /> : '2'}
          </span>
          <span>Payment</span>
        </button>

        <ChevronRight className="h-4 w-4 text-slate-300" />

        <span className={`flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider ${
          step === 3 ? 'text-brand-burgundy' : 'text-slate-400'
        }`}>
          <span className="h-5 w-5 rounded-full flex items-center justify-center text-[10px] bg-brand-gold/20 text-brand-burgundy border border-brand-gold/30">
            3
          </span>
          <span>Review</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Workflows */}
        <div className="lg:col-span-2 bg-white rounded-lg p-6 border border-brand-gold/10 shadow-sm space-y-6">
          {/* STEP 1: SHIPPING ADDRESS */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-serif text-lg font-bold text-brand-burgundy uppercase border-b border-brand-gold/10 pb-2 flex items-center gap-1.5">
                <MapPin className="h-5 w-5 text-brand-gold" />
                <span>Shipping Details</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-sm bg-white ${
                      formErrors.fullName ? 'border-red-400' : 'border-brand-gold/20'
                    }`}
                  />
                  {formErrors.fullName && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.fullName}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-sm bg-white ${
                      formErrors.email ? 'border-red-400' : 'border-brand-gold/20'
                    }`}
                  />
                  {formErrors.email && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.email}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70 block mb-1">Phone Number (10 digit) *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 9876543210"
                    className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-sm bg-white ${
                      formErrors.phone ? 'border-red-400' : 'border-brand-gold/20'
                    }`}
                  />
                  {formErrors.phone && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70 block mb-1">Street Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows="3"
                    className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-sm bg-white ${
                      formErrors.address ? 'border-red-400' : 'border-brand-gold/20'
                    }`}
                  />
                  {formErrors.address && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.address}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70 block mb-1">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-sm bg-white ${
                      formErrors.city ? 'border-red-400' : 'border-brand-gold/20'
                    }`}
                  />
                  {formErrors.city && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.city}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70 block mb-1">State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-sm bg-white ${
                      formErrors.state ? 'border-red-400' : 'border-brand-gold/20'
                    }`}
                  />
                  {formErrors.state && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.state}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70 block mb-1">Pincode (6 digits) *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    placeholder="e.g. 560038"
                    className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-sm bg-white ${
                      formErrors.pincode ? 'border-red-400' : 'border-brand-gold/20'
                    }`}
                  />
                  {formErrors.pincode && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.pincode}</p>}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end">
                <button
                  onClick={handleNextStep}
                  className="px-8 py-3 bg-brand-burgundy hover:bg-brand-burgundy/90 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-md cursor-pointer"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: PAYMENT METHOD */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-serif text-lg font-bold text-brand-burgundy uppercase border-b border-brand-gold/10 pb-2 flex items-center gap-1.5">
                <CreditCard className="h-5 w-5 text-brand-gold" />
                <span>Select Payment Method</span>
              </h2>

              <div className="space-y-3">
                <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                  formData.paymentMethod === 'upi' ? 'border-brand-burgundy bg-brand-cream/30' : 'border-brand-gold/20 bg-white'
                }`}>
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleInputChange}
                      className="accent-brand-burgundy"
                    />
                    <div>
                      <span className="text-sm font-semibold text-brand-charcoal block">BHIM UPI / QR Code</span>
                      <span className="text-xs text-brand-charcoal/50 font-light">Pay instantly using Google Pay, PhonePe, or Paytm QR.</span>
                    </div>
                  </div>
                  <Smartphone className="h-5 w-5 text-brand-gold" />
                </label>

                <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                  formData.paymentMethod === 'card' ? 'border-brand-burgundy bg-brand-cream/30' : 'border-brand-gold/20 bg-white'
                }`}>
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                      className="accent-brand-burgundy"
                    />
                    <div>
                      <span className="text-sm font-semibold text-brand-charcoal block">Credit or Debit Card</span>
                      <span className="text-xs text-brand-charcoal/50 font-light">Secure credit cards with Visa, Mastercard, RuPay, or Amex.</span>
                    </div>
                  </div>
                  <CreditCard className="h-5 w-5 text-brand-gold" />
                </label>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 border border-brand-burgundy text-brand-burgundy rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Back to Shipping
                </button>
                <button
                  onClick={handleNextStep}
                  className="px-8 py-3 bg-brand-burgundy hover:bg-brand-burgundy/90 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-md cursor-pointer"
                >
                  Continue to Review
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ORDER REVIEW */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-serif text-lg font-bold text-brand-burgundy uppercase border-b border-brand-gold/10 pb-2 flex items-center gap-1.5">
                <ShieldCheck className="h-5 w-5 text-brand-gold" />
                <span>Review & Confirm Order</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-brand-cream/40 p-4 border border-brand-gold/10 rounded-lg text-sm">
                <div>
                  <h3 className="font-bold text-brand-burgundy uppercase text-xs tracking-wider mb-2">Shipping To:</h3>
                  <p className="font-semibold text-brand-charcoal">{formData.fullName}</p>
                  <p className="text-brand-charcoal/80 font-light mt-0.5">{formData.address}</p>
                  <p className="text-brand-charcoal/80 font-light">{formData.city}, {formData.state} - {formData.pincode}</p>
                  <p className="text-brand-charcoal/80 font-light mt-1">Phone: {formData.phone}</p>
                </div>

                <div>
                  <h3 className="font-bold text-brand-burgundy uppercase text-xs tracking-wider mb-2">Payment Method:</h3>
                  <p className="font-semibold text-brand-charcoal uppercase tracking-wider">
                    {formData.paymentMethod === 'upi' ? 'BHIM UPI QR' : 'Credit / Debit Card'}
                  </p>
                  <p className="text-[11px] text-brand-emerald font-semibold uppercase tracking-wider mt-1 flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Safe & Secured checkout verified</span>
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 border border-brand-burgundy text-brand-burgundy rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Back to Payment
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="px-8 py-3.5 bg-brand-burgundy hover:bg-brand-gold hover:text-brand-charcoal text-brand-cream rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md flex items-center space-x-1.5 cursor-pointer"
                >
                  <Check className="h-4 w-4" />
                  <span>Place Your Order</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Order summary breakdown */}
        <div className="bg-white rounded-lg p-6 border border-brand-gold/10 shadow-sm space-y-4 font-sans">
          <h3 className="font-serif text-base font-bold text-brand-burgundy uppercase border-b border-brand-gold/15 pb-2 tracking-wide">
            Order Review
          </h3>

          <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
            {cartItems.map((item) => {
              const activePrice = item.product.discountPrice || item.product.price;
              return (
                <div key={item.product.id} className="flex space-x-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-12 w-10 object-cover rounded border border-brand-gold/10"
                  />
                  <div className="flex-grow min-w-0">
                    <h4 className="text-xs font-semibold text-brand-charcoal truncate">{item.product.name}</h4>
                    <p className="text-[10px] text-brand-charcoal/50 uppercase tracking-widest">{item.product.subCategory}</p>
                    <div className="flex justify-between items-center mt-1 text-xs">
                      <span className="text-brand-charcoal/60">Qty: {item.quantity}</span>
                      <span className="font-semibold text-brand-burgundy">
                        ₹{(activePrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="h-[1px] bg-brand-gold/15 my-2" />

          <div className="space-y-2 text-xs text-brand-charcoal/70">
            <div className="flex justify-between">
              <span>Items Total</span>
              <span>₹{getSubtotal().toLocaleString('en-IN')}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-brand-emerald font-semibold">
                <span>Cart Discount</span>
                <span>- ₹{discount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Estimated GST (5%)</span>
              <span>₹{tax.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="text-brand-emerald font-semibold uppercase tracking-wider text-[10px]">FREE</span>
            </div>
          </div>

          <div className="h-[1px] bg-brand-gold/15 my-2" />

          <div className="flex justify-between items-baseline font-bold text-brand-charcoal">
            <span className="text-xs uppercase tracking-wider">Total Payable</span>
            <span className="text-lg text-brand-burgundy">
              ₹{total.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
