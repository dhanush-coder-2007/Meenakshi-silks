import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { Star, ShieldCheck, Heart, RotateCcw, Truck, Award, Check, Plus, Minus, ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = PRODUCTS.find((p) => p.id === id);

  // States
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [blouseOption, setBlouseOption] = useState('unstitched');
  const [addedToCartToast, setAddedToCartToast] = useState(false);
  const [activeTab, setActiveTab] = useState('specs');
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%' });

  // Reset index on product change
  useEffect(() => {
    setActiveImageIndex(0);
    setQuantity(1);
    setBlouseOption('unstitched');
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center font-sans">
        <h2 className="font-serif text-2xl font-bold text-brand-burgundy uppercase">Product Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">The heritage piece you are looking for does not exist or has been sold.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block px-6 py-2.5 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const activePrice = product.discountPrice || product.price;
  const hasDiscount = !!product.discountPrice;
  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCartToast(true);
    setTimeout(() => setAddedToCartToast(false), 3000);
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${product.images[activeImageIndex]})`,
      backgroundPosition: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', backgroundPosition: '0% 0%' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      {/* Back to Shop Nav */}
      <Link to="/shop" className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-brand-charcoal/60 hover:text-brand-burgundy mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Shop</span>
      </Link>

      {/* Main product detail section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Column: Gallery */}
        <div className="space-y-4">
          {/* Main Showcase Box */}
          <div
            className="relative aspect-[4/5] bg-white rounded-lg overflow-hidden border border-brand-gold/10 cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              className="h-full w-full object-cover object-top"
            />
            {/* Hover Magnifying glass display */}
            <div
              className="absolute inset-0 bg-no-repeat pointer-events-none scale-150 border border-brand-gold/20 shadow-inner"
              style={{
                ...zoomStyle,
                backgroundSize: '200%'
              }}
            />
            
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-brand-burgundy text-brand-cream text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded shadow-md z-10">
                New Arrival
              </span>
            )}
          </div>

          {/* Thumbnail Selection */}
          {product.images.length > 1 && (
            <div className="flex space-x-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`h-24 w-20 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-brand-burgundy shadow' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`thumbnail ${idx}`} className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">{product.subCategory} Handloom</span>
            <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl font-extrabold text-brand-burgundy uppercase tracking-wide leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center space-x-4 pt-1">
              <div className="flex items-center space-x-1 text-amber-500 text-sm font-bold">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-300'}`}
                  />
                ))}
                <span className="text-brand-charcoal/80 ml-1.5">{product.rating}</span>
              </div>
              <span className="h-4 w-[1px] bg-slate-200" />
              <span className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider">{product.reviewCount} Verified Reviews</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-brand-cream border border-brand-gold/15 p-4 rounded-lg flex items-baseline space-x-3">
            <span className="text-2xl sm:text-3xl font-bold text-brand-burgundy">
              ₹{activePrice.toLocaleString('en-IN')}
            </span>
            {hasDiscount && (
              <span className="text-sm sm:text-base text-brand-charcoal/40 line-through">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
            <span className="text-[10px] text-brand-charcoal/50 uppercase font-semibold tracking-wider block">Inclusive of all taxes (5% GST)</span>
          </div>

          <p className="text-sm text-brand-charcoal/80 font-light leading-relaxed">
            {product.description}
          </p>

          {/* Saree Custom options */}
          {product.category === 'sarees' && (
            <div className="space-y-2.5 border-t border-brand-gold/10 pt-4">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70 block">Blouse Stitching Service</label>
              <select
                value={blouseOption}
                onChange={(e) => setBlouseOption(e.target.value)}
                className="w-full sm:w-80 px-3 py-2 border border-brand-gold/20 rounded focus:outline-none focus:border-brand-burgundy text-sm bg-white"
              >
                <option value="unstitched">Unstitched Blouse Piece (Standard - Free)</option>
                <option value="stitched-36">Stitched Designer Blouse (Size 36) (+ ₹1,500)</option>
                <option value="stitched-38">Stitched Designer Blouse (Size 38) (+ ₹1,500)</option>
                <option value="stitched-40">Stitched Designer Blouse (Size 40) (+ ₹1,500)</option>
                <option value="stitched-42">Stitched Designer Blouse (Size 42) (+ ₹1,500)</option>
              </select>
              <p className="text-[10px] text-brand-charcoal/50 font-light italic">Custom stitching takes an additional 5-7 working days.</p>
            </div>
          )}

          {/* Quantity Controls & Add to Cart */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 border-t border-brand-gold/10 pt-4">
            <div className="flex items-center border border-brand-gold/20 rounded bg-white">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="p-3 text-brand-charcoal/60 hover:text-brand-burgundy cursor-pointer"
                disabled={product.stock === 0}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-brand-charcoal">{quantity}</span>
              <button
                onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                className="p-3 text-brand-charcoal/60 hover:text-brand-burgundy cursor-pointer"
                disabled={product.stock === 0 || quantity >= product.stock}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 py-3.5 bg-brand-burgundy hover:bg-brand-burgundy/90 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors duration-300 shadow-md text-center cursor-pointer disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
            >
              {product.stock === 0 ? "Out of Stock" : "Add to Shopping Bag"}
            </button>
          </div>

          {/* Toast Notification */}
          <AnimatePresence>
            {addedToCartToast && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="p-3 bg-brand-emerald text-brand-cream border border-brand-gold/20 rounded flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider"
              >
                <Check className="h-4 w-4" />
                <span>Heirloom added to your bag successfully!</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Brand Assurance Guidelines */}
          <div className="grid grid-cols-2 gap-4 border-t border-brand-gold/10 pt-6">
            <div className="flex items-start space-x-2.5 text-xs text-brand-charcoal/70">
              <Award className="h-5 w-5 text-brand-gold flex-shrink-0" />
              <div>
                <span className="font-bold block text-brand-charcoal">Pure Silk Guarantee</span>
                <span className="font-light text-[11px]">Silk Mark / Handloom Mark Certified.</span>
              </div>
            </div>
            <div className="flex items-start space-x-2.5 text-xs text-brand-charcoal/70">
              <Truck className="h-5 w-5 text-brand-gold flex-shrink-0" />
              <div>
                <span className="font-bold block text-brand-charcoal">Free Insured Shipping</span>
                <span className="font-light text-[11px]">Complimentary pan-India courier.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section (Specs, Review, Policy) */}
      <div className="mt-20 border-t border-brand-gold/15 pt-10">
        <div className="flex border-b border-brand-gold/10 space-x-8">
          <button
            onClick={() => setActiveTab('specs')}
            className={`font-serif text-sm uppercase tracking-wider pb-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'specs' ? 'border-brand-burgundy text-brand-burgundy font-bold' : 'border-transparent text-brand-charcoal/50 hover:text-brand-burgundy'
            }`}
          >
            Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`font-serif text-sm uppercase tracking-wider pb-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'reviews' ? 'border-brand-burgundy text-brand-burgundy font-bold' : 'border-transparent text-brand-charcoal/50 hover:text-brand-burgundy'
            }`}
          >
            Reviews ({product.reviews.length})
          </button>
        </div>

        <div className="py-6">
          {activeTab === 'specs' && (
            <div className="max-w-3xl rounded-lg border border-brand-gold/10 overflow-hidden">
              <table className="w-full text-left border-collapse text-sm">
                <tbody>
                  {Object.entries(product.specifications).map(([key, val], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-cream/40'}>
                      <td className="px-6 py-3.5 font-semibold text-brand-charcoal/70 border-b border-brand-gold/5 w-1/3">{key}</td>
                      <td className="px-6 py-3.5 text-brand-charcoal border-b border-brand-gold/5 font-light leading-relaxed">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8 max-w-3xl">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="p-5 bg-white border border-brand-gold/10 rounded-lg space-y-3 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-sm text-brand-charcoal">{rev.user}</span>
                    <span className="text-xs text-brand-charcoal/40 font-light">{rev.date}</span>
                  </div>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${i < rev.rating ? 'fill-current' : 'text-slate-300'}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm font-light text-brand-charcoal/80 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Products Carousel Grid */}
      {relatedProducts.length > 0 && (
        <div className="mt-24">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-burgundy uppercase mb-8 tracking-wide">Related Masterpieces</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
