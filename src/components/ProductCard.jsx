import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Eye, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const activePrice = product.discountPrice || product.price;
  const hasDiscount = !!product.discountPrice;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-lg overflow-hidden border border-brand-gold/10 hover:border-brand-gold/30 hover:shadow-xl transition-all duration-500 flex flex-col h-full font-sans relative"
    >
      {/* Product Image and Overlay */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-cream/30">
        {/* Wishlist Toggle Button */}
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-brand-burgundy shadow-sm hover:scale-110 transition-all cursor-pointer"
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <Link to={`/product/${product.id}`} className="block h-full w-full">
          {/* Main Image */}
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Secondary Detail Image (shows on hover) */}
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} detail`}
              className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              loading="lazy"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1.5 z-10">
          {product.isNew && (
            <span className="bg-brand-burgundy text-brand-cream text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded shadow-sm">
              New Arrival
            </span>
          )}
          {hasDiscount && (
            <span className="bg-brand-gold text-brand-charcoal text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded shadow-sm">
              {discountPercent}% Off
            </span>
          )}
        </div>

        {/* Quick Action Overlay (Desktop) */}
        <div className="absolute inset-0 bg-brand-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 z-10">
          <Link
            to={`/product/${product.id}`}
            className="p-3 bg-white hover:bg-brand-burgundy text-brand-charcoal hover:text-white rounded-full transition-all duration-300 shadow-md transform translate-y-4 group-hover:translate-y-0 cursor-pointer"
            title="View Details"
          >
            <Eye className="h-5 w-5" />
          </Link>
          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
            className="p-3 bg-white hover:bg-brand-burgundy text-brand-charcoal hover:text-white rounded-full transition-all duration-300 shadow-md transform translate-y-4 group-hover:translate-y-0 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
            title={product.stock === 0 ? "Out of Stock" : "Add to Bag"}
          >
            <ShoppingBag className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Info Content */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          {/* Subcategory & Rating */}
          <div className="flex items-center justify-between text-xs text-brand-charcoal/60 uppercase tracking-widest mb-1.5">
            <span>{product.subCategory}</span>
            <div className="flex items-center space-x-0.5 text-amber-500 font-semibold">
              <Star className="h-3 w-3 fill-current" />
              <span>{product.rating}</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="font-serif text-sm sm:text-base font-bold text-brand-charcoal hover:text-brand-burgundy transition-colors line-clamp-1 mb-2">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
        </div>

        {/* Pricing & Add to Cart (Mobile Friendly) */}
        <div className="mt-3">
          <div className="flex items-baseline space-x-2">
            <span className="text-base sm:text-lg font-bold text-brand-burgundy">
              ₹{activePrice.toLocaleString('en-IN')}
            </span>
            {hasDiscount && (
              <span className="text-xs sm:text-sm text-brand-charcoal/40 line-through">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Quick Add (Visible on Mobile/Tablet explicitly, and on hover on desktop) */}
          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
            className="mt-3 w-full py-2 bg-brand-cream border border-brand-burgundy/30 text-brand-burgundy hover:bg-brand-burgundy hover:text-white rounded text-xs font-semibold uppercase tracking-wider transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 cursor-pointer disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200"
          >
            {product.stock === 0 ? "Out of Stock" : "Add to Bag"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
