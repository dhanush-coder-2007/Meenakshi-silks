import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, User, Menu, X, ShieldCheck, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { AnimatePresence, motion } from 'framer-motion';
import LoginForm from './LoginForm';


export default function Navbar() {
  const { getCartCount, cartItems, getSubtotal, removeFromCart, addToCart } = useCart();
  const { user, loginAsAdmin, logout, isAdmin, isCustomer } = useAuth();
  const { wishlistItems, toggleWishlist, getWishlistCount } = useWishlist();
  
  const navigate = useNavigate();
  const location = useLocation();

  // Navigation Panel Controls
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartDropdownOpen, setIsCartDropdownOpen] = useState(false);
  const [isWishlistDrawerOpen, setIsWishlistDrawerOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Search input state
  const [searchQuery, setSearchQuery] = useState('');


  const handleToggleAdmin = () => {
    setIsUserDropdownOpen(false);
    if (isAdmin) {
      logout();
      navigate('/');
    } else {
      loginAsAdmin();
      navigate('/admin');
    }
  };

  const handleLogout = async () => {
    setIsUserDropdownOpen(false);
    setIsMobileMenuOpen(false);
    await logout();
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };


  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Women', path: '/shop?category=women' },
    { name: 'Men', path: '/shop?category=men' },
    { name: 'Kids', path: '/shop?category=kids' },
    { name: 'New Arrivals', path: '/shop?new=true' },
    { name: 'Offers', path: '/shop?offers=true' }
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-brand-gold/20 glass-effect">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* 1. Brand Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex flex-col items-start select-none">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-brand-burgundy uppercase">
                  Meenakshi
                </span>
                <span className="text-[10px] tracking-[0.25em] font-medium text-brand-gold uppercase -mt-1 pl-0.5">
                  Silks
                </span>
              </Link>
            </div>

            {/* 2. Navigation Links (Desktop) */}
            <div className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path.split('?')[0] && 
                  (link.path.includes('?') ? location.search === link.path.substring(link.path.indexOf('?')) : location.search === '');
                
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`font-sans text-xs font-semibold tracking-wider uppercase transition-colors duration-300 relative py-1 ${
                      isActive ? 'text-brand-burgundy' : 'text-brand-charcoal/70 hover:text-brand-burgundy'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavBorder"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* 3. Action Icons */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Search Toggle */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-brand-charcoal hover:text-brand-burgundy rounded-full hover:bg-brand-gold/5 transition-colors cursor-pointer"
                title="Search Products"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Wishlist Icon with count badge */}
              <button
                onClick={() => setIsWishlistDrawerOpen(true)}
                className="p-2 text-brand-charcoal hover:text-brand-burgundy rounded-full hover:bg-brand-gold/5 transition-colors relative cursor-pointer"
                title="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {getWishlistCount() > 0 && (
                  <span className="absolute top-0.5 right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-burgundy text-[9px] font-bold text-white ring-2 ring-brand-cream">
                    {getWishlistCount()}
                  </span>
                )}
              </button>

              {/* Cart Icon with count badge */}
              <div className="relative">
                <button
                  onClick={() => setIsCartDropdownOpen(!isCartDropdownOpen)}
                  className="p-2 text-brand-charcoal hover:text-brand-burgundy rounded-full hover:bg-brand-gold/5 transition-colors relative cursor-pointer"
                  title="Cart"
                >
                  <ShoppingBag className="h-5 w-5" />
                  {getCartCount() > 0 && (
                    <span className="absolute top-0.5 right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-burgundy text-[9px] font-bold text-white ring-2 ring-brand-cream">
                      {getCartCount()}
                    </span>
                  )}
                </button>

                {/* Cart Dropdown Preview */}
                <AnimatePresence>
                  {isCartDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsCartDropdownOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-80 sm:w-96 rounded-lg bg-white border border-brand-gold/20 shadow-xl z-20 overflow-hidden font-sans"
                      >
                        <div className="p-4 border-b border-brand-gold/10 flex justify-between items-center bg-brand-cream">
                          <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-burgundy">Your Bag ({getCartCount()})</h3>
                          <Link
                            to="/cart"
                            onClick={() => setIsCartDropdownOpen(false)}
                            className="text-xs text-brand-gold hover:text-brand-burgundy font-semibold uppercase tracking-wider"
                          >
                            View Full Cart
                          </Link>
                        </div>
                        
                        <div className="max-h-72 overflow-y-auto p-4 space-y-3">
                          {cartItems.length === 0 ? (
                            <div className="text-center py-6">
                              <ShoppingBag className="mx-auto h-8 w-8 text-brand-charcoal/20 mb-2" />
                              <p className="text-sm text-brand-charcoal/60">Your shopping bag is empty.</p>
                            </div>
                          ) : (
                            cartItems.map((item) => (
                              <div key={item.product.id} className="flex space-x-3 pb-3 border-b border-brand-gold/10 last:border-b-0">
                                <img
                                  src={item.product.images[0]}
                                  alt={item.product.name}
                                  className="h-14 w-12 object-cover rounded border border-brand-gold/10"
                                />
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-xs font-semibold text-brand-charcoal truncate">{item.product.name}</h4>
                                  <p className="text-[10px] text-brand-charcoal/50 uppercase tracking-wider mt-0.5">{item.product.subCategory}</p>
                                  <div className="flex items-center justify-between mt-1">
                                    <span className="text-xs text-brand-charcoal/80">Qty: {item.quantity}</span>
                                    <span className="text-xs font-semibold text-brand-burgundy">
                                      ₹{(item.product.discountPrice || item.product.price).toLocaleString('en-IN')}
                                    </span>
                                  </div>
                                </div>
                                <button
                                  onClick={() => removeFromCart(item.product.id)}
                                  className="text-brand-charcoal/30 hover:text-brand-burgundy p-1 self-start transition-colors cursor-pointer"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))
                          )}
                        </div>

                        {cartItems.length > 0 && (
                          <div className="p-4 border-t border-brand-gold/10 bg-brand-cream/50 space-y-3">
                            <div className="flex justify-between items-center text-sm font-semibold">
                              <span className="text-brand-charcoal/80">Subtotal:</span>
                              <span className="text-brand-burgundy">₹{getSubtotal().toLocaleString('en-IN')}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <Link
                                to="/cart"
                                onClick={() => setIsCartDropdownOpen(false)}
                                className="text-center py-2 border border-brand-burgundy text-brand-burgundy hover:bg-brand-burgundy hover:text-white rounded text-xs font-semibold uppercase tracking-wider transition-colors duration-300"
                              >
                                View Cart
                              </Link>
                              <Link
                                to="/checkout"
                                onClick={() => setIsCartDropdownOpen(false)}
                                className="text-center py-2 bg-brand-burgundy hover:bg-brand-burgundy/90 text-white rounded text-xs font-semibold uppercase tracking-wider transition-colors duration-300 shadow-sm"
                              >
                                Checkout
                              </Link>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Account Dropdown or login toggle */}
              <div className="relative">
                <button
                  onClick={() => {
                    if (user.name === "Guest User") {
                      setIsLoginModalOpen(true);
                    } else {
                      setIsUserDropdownOpen(!isUserDropdownOpen);
                    }
                  }}
                  className="p-2 text-brand-charcoal hover:text-brand-burgundy rounded-full hover:bg-brand-gold/5 transition-colors cursor-pointer"
                  title="Account"
                >
                  <User className="h-5 w-5" />
                </button>

                <AnimatePresence>
                  {isUserDropdownOpen && user.name !== "Guest User" && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsUserDropdownOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-60 rounded-lg bg-white border border-brand-gold/20 shadow-xl z-20 overflow-hidden font-sans"
                      >
                        <div className="px-4 py-3 bg-brand-burgundy text-brand-cream border-b border-brand-gold/20">
                          <p className="text-xs uppercase tracking-wider text-brand-gold font-medium">Logged in as</p>
                          <p className="font-semibold text-sm truncate">{user.name}</p>
                          <span className="inline-block mt-1 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded bg-brand-gold text-brand-burgundy">
                            {user.role}
                          </span>
                        </div>
                        <div className="py-1">
                          {isCustomer && !isAdmin && (
                            <>
                              <Link
                                to="/account"
                                onClick={() => setIsUserDropdownOpen(false)}
                                className="w-full text-left px-4 py-2 text-sm text-brand-charcoal hover:bg-brand-cream hover:text-brand-burgundy font-medium flex items-center space-x-2"
                              >
                                <User className="h-4 w-4 text-brand-gold" />
                                <span>My Account</span>
                              </Link>
                              <Link
                                to="/orders"
                                onClick={() => setIsUserDropdownOpen(false)}
                                className="w-full text-left px-4 py-2 text-sm text-brand-charcoal hover:bg-brand-cream hover:text-brand-burgundy font-medium flex items-center space-x-2"
                              >
                                <ShoppingBag className="h-4 w-4 text-brand-gold" />
                                <span>My Orders</span>
                              </Link>
                            </>
                          )}
                          <button
                            onClick={handleToggleAdmin}
                            className="w-full text-left px-4 py-2 text-sm text-brand-charcoal hover:bg-brand-cream hover:text-brand-burgundy font-medium flex items-center space-x-2 cursor-pointer"
                          >
                            {isAdmin ? (
                              <>
                                <User className="h-4 w-4 text-brand-gold" />
                                <span>Customer Store</span>
                              </>
                            ) : (
                              <>
                                <ShieldCheck className="h-4 w-4 text-brand-gold" />
                                <span>Admin Dashboard</span>
                              </>
                            )}
                          </button>
                          <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-brand-cream font-medium flex items-center space-x-2 cursor-pointer"
                          >
                            <span>Logout</span>
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-brand-charcoal hover:text-brand-burgundy rounded-full hover:bg-brand-gold/5 transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* 4. EXPANDABLE SEARCH OVERLAY */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-brand-cream border-b border-brand-gold/15 overflow-hidden w-full absolute top-20 z-45"
            >
              <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
                <form onSubmit={handleSearchSubmit} className="flex gap-2 items-center">
                  <input
                    type="text"
                    placeholder="Search premium silk sarees, lehengas, bridal collection..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2.5 border border-brand-gold/25 focus:outline-none focus:border-brand-burgundy rounded text-sm bg-white"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal text-xs font-bold uppercase tracking-wider rounded transition-colors cursor-pointer"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="p-2 text-brand-charcoal hover:text-brand-burgundy hover:bg-brand-gold/10 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 5. WISHLIST SIDE DRAWER */}
      <AnimatePresence>
        {isWishlistDrawerOpen && (
          <>
            {/* Backdrop overlay */}
            <div className="fixed inset-0 z-50 bg-black/40" onClick={() => setIsWishlistDrawerOpen(false)} />
            
            {/* Drawer container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-80 sm:w-96 bg-brand-cream border-l border-brand-gold/20 p-6 flex flex-col space-y-6 shadow-2xl font-sans"
            >
              <div className="flex justify-between items-center border-b border-brand-gold/10 pb-4">
                <h3 className="font-serif text-base font-bold uppercase tracking-wider text-brand-burgundy flex items-center gap-1.5">
                  <Heart className="h-5 w-5 text-brand-gold fill-current" />
                  <span>My Wishlist ({getWishlistCount()})</span>
                </h3>
                <button
                  onClick={() => setIsWishlistDrawerOpen(false)}
                  className="p-1 rounded-full text-brand-charcoal hover:text-brand-burgundy cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {wishlistItems.length === 0 ? (
                  <div className="text-center py-16 text-brand-charcoal/50 flex flex-col items-center">
                    <Heart className="h-10 w-10 text-brand-gold/20 mb-3" />
                    <p className="text-sm font-light">Your wishlist is empty.</p>
                    <Link
                      to="/shop"
                      onClick={() => setIsWishlistDrawerOpen(false)}
                      className="text-xs text-brand-burgundy hover:text-brand-gold underline uppercase font-bold mt-2 tracking-wider"
                    >
                      Shop Now
                    </Link>
                  </div>
                ) : (
                  wishlistItems.map((item) => {
                    const activePrice = item.discountPrice || item.price;
                    return (
                      <div key={item.id} className="flex space-x-3.5 pb-4 border-b border-brand-gold/10 last:border-b-0">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="h-16 w-14 object-cover rounded border border-brand-gold/10"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-brand-charcoal truncate hover:text-brand-burgundy">
                            <Link to={`/product/${item.id}`} onClick={() => setIsWishlistDrawerOpen(false)}>{item.name}</Link>
                          </h4>
                          <p className="text-[10px] text-brand-charcoal/50 uppercase tracking-wider mt-0.5">{item.subCategory}</p>
                          <span className="text-xs font-bold text-brand-burgundy block mt-1">
                            ₹{activePrice.toLocaleString('en-IN')}
                          </span>
                          
                          <div className="flex items-center space-x-3 mt-2.5">
                            <button
                              onClick={() => {
                                addToCart(item, 1);
                                toggleWishlist(item); // remove from wishlist after placing in cart
                              }}
                              className="text-[10px] font-bold uppercase tracking-wider text-brand-burgundy hover:text-brand-gold flex items-center gap-1 cursor-pointer"
                            >
                              <span>Move to Bag</span>
                            </button>
                            <span className="text-slate-200">|</span>
                            <button
                              onClick={() => toggleWishlist(item)}
                              className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 hover:text-red-500 flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 6. ACCOUNT LOGIN MODAL */}
      <AnimatePresence>
        {isLoginModalOpen && !isCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60"
              onClick={() => setIsLoginModalOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-lg border border-brand-gold/15 p-6 sm:p-8 w-full max-w-sm z-10 shadow-2xl relative"
            >
              <button
                onClick={() => setIsLoginModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <LoginForm redirectTo="/account" />

              {/* Demo Admin Quick Access */}
              <div className="mt-5 pt-3 border-t text-center">
                <button
                  onClick={() => {
                    loginAsAdmin();
                    setIsLoginModalOpen(false);
                    navigate('/admin');
                  }}
                  className="w-full py-1.5 bg-brand-burgundy/5 hover:bg-brand-burgundy/10 text-brand-burgundy rounded text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Admin Panel Quick Access
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. MOBILE SIDE NAV DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-72 bg-brand-cream border-r border-brand-gold/20 p-6 flex flex-col space-y-6 shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-brand-gold/10 pb-4">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex flex-col select-none">
                  <span className="font-serif text-lg font-bold text-brand-burgundy uppercase">Meenakshi</span>
                  <span className="text-[9px] tracking-[0.25em] font-medium text-brand-gold uppercase -mt-1">Silks</span>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-full text-brand-charcoal hover:text-brand-burgundy cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation links in mobile menu */}
              <div className="flex flex-col space-y-4 flex-grow">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-sans font-semibold text-xs tracking-wider uppercase text-brand-charcoal hover:text-brand-burgundy transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* Mobile Menu Bottom Area */}
              <div className="border-t border-brand-gold/10 pt-4 flex flex-col space-y-3">
                {user.name !== "Guest User" ? (
                  <>
                    <div className="flex items-center space-x-2 px-2 py-1 bg-brand-gold/5 rounded">
                      <User className="h-4 w-4 text-brand-gold" />
                      <span className="text-xs font-semibold text-brand-charcoal truncate">{user.name}</span>
                    </div>
                    {isCustomer && !isAdmin && (
                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          to="/account"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-center py-2 border border-brand-gold/40 text-brand-charcoal hover:border-brand-burgundy hover:text-brand-burgundy rounded text-xs font-semibold uppercase tracking-wider transition-colors"
                        >
                          My Account
                        </Link>
                        <Link
                          to="/orders"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-center py-2 border border-brand-gold/40 text-brand-charcoal hover:border-brand-burgundy hover:text-brand-burgundy rounded text-xs font-semibold uppercase tracking-wider transition-colors"
                        >
                          My Orders
                        </Link>
                      </div>
                    )}
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleToggleAdmin();
                      }}
                      className="w-full text-center py-2 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {isAdmin ? "Go to Customer Store" : "Go to Admin Panel"}
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-center py-2 border border-slate-300 text-slate-500 rounded text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsLoginModalOpen(true);
                    }}
                    className="w-full text-center py-2.5 bg-brand-burgundy text-white hover:bg-brand-burgundy/95 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Account Sign In
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
