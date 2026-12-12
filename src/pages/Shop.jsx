import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, Search, RotateCcw, X, Grid, Heart, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Base filters derived from URL Search Params
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  // Local state for interactive filtering
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState(100000);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [visibleCount, setVisibleCount] = useState(6); // Load more count
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync state with SearchParams updates (e.g. clicking nav links)
  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setSelectedCategory(cat);
    
    const searchVal = searchParams.get('search') || '';
    setSearchQuery(searchVal);
    
    // Reset paginated view count on filter changes
    setVisibleCount(6);
  }, [searchParams]);

  const handleCategoryTabChange = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  const handleSizeToggle = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
    setVisibleCount(6);
  };

  const handleColorToggle = (color) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
    setVisibleCount(6);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange(100000);
    setSortBy('default');
    setSearchParams({});
    setVisibleCount(6);
  };

  // Static list of sizes for filtering
  const filterSizes = ["Unstitched", "S", "M", "L", "XL", "XXL"];

  // Static list of colors for filtering (rich heritage names mapped to keywords)
  const filterColors = [
    { label: "Crimson Red / Wine", keyword: "crimson" },
    { label: "Emerald Green", keyword: "emerald" },
    { label: "Antique Gold", keyword: "gold" },
    { label: "Mint Green", keyword: "mint" },
    { label: "Mustard Yellow", keyword: "mustard" },
    { label: "Royal Blue", keyword: "blue" },
    { label: "Midnight Black", keyword: "black" },
    { label: "Ivory White", keyword: "ivory" }
  ];

  // Helper keyword mapper to check if color fits description or specs
  const checkColorMatch = (product, keywords) => {
    const text = (product.name + " " + product.description + " " + JSON.stringify(product.specifications)).toLowerCase();
    return keywords.some(keyword => text.includes(keyword));
  };

  // Helper keyword mapper to check if size fits specifications
  const checkSizeMatch = (product, sizes) => {
    if (sizes.length === 0) return true;
    const text = (JSON.stringify(product.specifications) + " " + product.description).toLowerCase();
    
    return sizes.some(size => {
      if (size === "Unstitched") {
        return text.includes("unstitched") || text.includes("blouse piece") || product.category === 'sarees';
      }
      // Check for S, M, L, XL, XXL margins
      const sizePattern = new RegExp(`\\b${size.toLowerCase()}\\b`);
      return sizePattern.test(text) || text.includes(`size ${size.toLowerCase()}`);
    });
  };

  // Filter & Sort Logic (Focusing primarily on Women's items, excluding Men/Kids categories unless selected)
  const showNewOnly = searchParams.get('new') === 'true';
  const showOffersOnly = searchParams.get('offers') === 'true';

  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Filter out Men/Kids unless explicitly requested by category tab
    const isWomenCategory = ['sarees', 'kurtis', 'dresses', 'lehengas', 'tops', 'ethnic'].includes(product.category);
    const matchesGenderFocus = selectedCategory === 'men' || selectedCategory === 'kids' || isWomenCategory;
    if (!matchesGenderFocus) return false;

    // 2. Search Text
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // 3. Category Tab Mapping
    let matchesCategory = false;
    if (selectedCategory === 'all' || selectedCategory === 'women') {
      matchesCategory = isWomenCategory;
    } else {
      matchesCategory = product.category === selectedCategory;
    }

    // 4. Price range
    const activePrice = product.discountPrice || product.price;
    const matchesPrice = activePrice <= priceRange;

    // 5. Size matching
    const matchesSize = checkSizeMatch(product, selectedSizes);

    // 6. Color matching
    const matchesColor = selectedColors.length === 0 || checkColorMatch(product, selectedColors);

    // 7. New / offers flags
    const matchesNew = !showNewOnly || product.isNew;
    const matchesOffers = !showOffersOnly || (product.discountPrice !== null);

    return matchesSearch && matchesCategory && matchesPrice && matchesSize && matchesColor && matchesNew && matchesOffers;
  }).sort((a, b) => {
    const aPrice = a.discountPrice || a.price;
    const bPrice = b.discountPrice || b.price;

    if (sortBy === 'price-low') return aPrice - bPrice;
    if (sortBy === 'price-high') return bPrice - aPrice;
    if (sortBy === 'newest') return b.isNew ? 1 : -1;
    if (sortBy === 'popularity') return b.rating - a.rating;
    return 0;
  });

  // Paginated/Shown subset
  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      
      {/* 1. PAGE HEADING */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">Heritage Wardrobe</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-burgundy uppercase tracking-wide">
          Women's Collection
        </h1>
        <p className="text-xs sm:text-sm text-brand-charcoal/60 font-light max-w-xl mx-auto leading-relaxed">
          Step into legacy drapes and contemporary coordinates. Handwoven details, pure mulberry silks, and customized stitchwork tailored for absolute grace.
        </p>
        <div className="h-[1.5px] w-16 bg-brand-gold mx-auto mt-2" />
      </div>

      {/* 2. CATEGORY TABS (Desktop & Responsive scrolling) */}
      <div className="border-b border-brand-gold/15 pb-2 mb-8 overflow-x-auto flex scrollbar-none space-x-2 justify-start md:justify-center">
        <button
          onClick={() => handleCategoryTabChange('all')}
          className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
            selectedCategory === 'all' || selectedCategory === 'women'
              ? 'bg-brand-burgundy text-white shadow-md'
              : 'text-brand-charcoal/60 hover:text-brand-burgundy bg-brand-cream/50'
          }`}
        >
          All Collections
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryTabChange(cat.id)}
            className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-brand-burgundy text-white shadow-md'
                : 'text-brand-charcoal/60 hover:text-brand-burgundy bg-brand-cream/50'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* 3. CONTROL PANEL (Search / Sort / Toggle filters) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-gold/10 pb-5 mb-8 gap-4">
        <div className="flex items-center space-x-1.5 text-xs text-brand-charcoal/50 uppercase tracking-wider font-semibold">
          <Grid className="h-4 w-4 text-brand-gold" />
          <span>Showing {displayedProducts.length} of {filteredProducts.length} pieces</span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search collection..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-brand-gold/20 rounded focus:outline-none focus:border-brand-burgundy text-xs bg-white min-w-[200px]"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-brand-charcoal/40" />
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-brand-gold/20 rounded focus:outline-none focus:border-brand-burgundy text-xs bg-white font-semibold text-brand-charcoal/70"
          >
            <option value="default">Sort by: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest Arrivals</option>
            <option value="popularity">Popularity (Rating)</option>
          </select>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden flex items-center justify-center space-x-2 px-4 py-2 border border-brand-burgundy text-brand-burgundy rounded text-xs font-bold uppercase tracking-wider hover:bg-brand-burgundy hover:text-white transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* 4. PRODUCT GRID & SIDEBAR FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        
        {/* DESKTOP SIDEBAR FILTERS */}
        <aside className="hidden md:block space-y-6 bg-white p-6 rounded-lg border border-brand-gold/10 sticky top-28 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-gold/10 pb-3">
            <h3 className="font-serif font-bold uppercase tracking-wider text-brand-burgundy text-sm flex items-center space-x-1.5">
              <SlidersHorizontal className="h-4 w-4 text-brand-gold" />
              <span>Filters</span>
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-[10px] text-brand-charcoal/50 hover:text-brand-burgundy flex items-center space-x-1 font-bold uppercase tracking-wider cursor-pointer"
              title="Reset Filters"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-brand-charcoal/70">
              <span>Max Price</span>
              <span className="text-brand-burgundy font-semibold">₹{priceRange.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="3000"
              max="100000"
              step="1000"
              value={priceRange}
              onChange={(e) => {
                setPriceRange(Number(e.target.value));
                setVisibleCount(6);
              }}
              className="w-full accent-brand-burgundy cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[9px] text-slate-400 font-semibold uppercase tracking-wider">
              <span>Min: ₹3K</span>
              <span>Max: ₹100K</span>
            </div>
          </div>

          {/* Size Filter Checkboxes */}
          <div className="space-y-3 border-t border-brand-gold/10 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70">Select Size</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {filterSizes.map(size => {
                const checked = selectedSizes.includes(size);
                return (
                  <label key={size} className="flex items-center space-x-2 cursor-pointer font-medium text-brand-charcoal/80 hover:text-brand-burgundy">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleSizeToggle(size)}
                      className="accent-brand-burgundy rounded cursor-pointer"
                    />
                    <span>{size}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Color Filter Checkboxes */}
          <div className="space-y-3 border-t border-brand-gold/10 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70">Select Color</h4>
            <div className="flex flex-col space-y-2 text-xs">
              {filterColors.map(color => {
                const checked = selectedColors.includes(color.keyword);
                return (
                  <label key={color.keyword} className="flex items-center space-x-2 cursor-pointer font-medium text-brand-charcoal/80 hover:text-brand-burgundy">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleColorToggle(color.keyword)}
                      className="accent-brand-burgundy rounded cursor-pointer"
                    />
                    <span>{color.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </aside>

        {/* PRODUCTS CATALOG GRID */}
        <section className="md:col-span-3 space-y-8">
          
          {/* Active Filter Badges */}
          {(selectedCategory !== 'all' && selectedCategory !== 'women' || selectedSizes.length > 0 || selectedColors.length > 0 || priceRange < 100000 || searchQuery || showNewOnly || showOffersOnly) && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-brand-charcoal/50 uppercase tracking-wider font-bold mr-1">Active filters:</span>
              
              {selectedCategory !== 'all' && selectedCategory !== 'women' && (
                <span className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-burgundy text-xs font-semibold px-2.5 py-1 rounded border border-brand-gold/20 uppercase tracking-wider">
                  <span>Category: {selectedCategory}</span>
                  <X className="h-3 w-3 cursor-pointer" onClick={() => handleCategoryTabChange('all')} />
                </span>
              )}

              {selectedSizes.map(size => (
                <span key={size} className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-burgundy text-xs font-semibold px-2.5 py-1 rounded border border-brand-gold/20 uppercase tracking-wider">
                  <span>Size: {size}</span>
                  <X className="h-3 w-3 cursor-pointer" onClick={() => handleSizeToggle(size)} />
                </span>
              ))}

              {selectedColors.map(color => {
                const label = filterColors.find(c => c.keyword === color)?.label || color;
                return (
                  <span key={color} className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-burgundy text-xs font-semibold px-2.5 py-1 rounded border border-brand-gold/20 uppercase tracking-wider">
                    <span>Color: {label}</span>
                    <X className="h-3 w-3 cursor-pointer" onClick={() => handleColorToggle(color)} />
                  </span>
                );
              })}

              {priceRange < 100000 && (
                <span className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-burgundy text-xs font-semibold px-2.5 py-1 rounded border border-brand-gold/20 uppercase tracking-wider">
                  <span>Under: ₹{priceRange.toLocaleString('en-IN')}</span>
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setPriceRange(100000)} />
                </span>
              )}

              {searchQuery && (
                <span className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-burgundy text-xs font-semibold px-2.5 py-1 rounded border border-brand-gold/20 uppercase tracking-wider">
                  <span>Search: "{searchQuery}"</span>
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                </span>
              )}

              {showNewOnly && (
                <span className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-burgundy text-xs font-semibold px-2.5 py-1 rounded border border-brand-gold/20 uppercase tracking-wider">
                  <span>New Arrivals</span>
                  <X className="h-3 w-3 cursor-pointer" onClick={() => {
                    searchParams.delete('new');
                    setSearchParams(searchParams);
                  }} />
                </span>
              )}

              {showOffersOnly && (
                <span className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-burgundy text-xs font-semibold px-2.5 py-1 rounded border border-brand-gold/20 uppercase tracking-wider">
                  <span>Active Offers</span>
                  <X className="h-3 w-3 cursor-pointer" onClick={() => {
                    searchParams.delete('offers');
                    setSearchParams(searchParams);
                  }} />
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-xs font-bold text-brand-burgundy hover:text-brand-gold underline uppercase tracking-wider cursor-pointer ml-1"
              >
                Clear All
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white border border-brand-gold/10 rounded-lg p-8 shadow-sm"
            >
              <RotateCcw className="h-10 w-10 text-brand-gold mx-auto mb-4" />
              <h3 className="font-serif text-lg font-bold text-brand-burgundy uppercase">No Masterpieces Found</h3>
              <p className="text-sm text-brand-charcoal/60 mt-2 font-light max-w-md mx-auto">
                No items match your active filters. Try adjusting your size, color, or price selection.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 px-6 py-2.5 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Show All Handlooms
              </button>
            </motion.div>
          ) : (
            <>
              {/* Responsive Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Load More Pagination Trigger */}
              {visibleCount < filteredProducts.length && (
                <div className="text-center pt-8 border-t border-brand-gold/10">
                  <button
                    onClick={() => setVisibleCount(prev => prev + 6)}
                    className="px-8 py-3.5 bg-brand-burgundy hover:bg-brand-gold hover:text-brand-charcoal text-white rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer inline-block"
                  >
                    Load More Masterpieces
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* MOBILE FILTERS SIDE DRAW OVERLAY */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setIsMobileFilterOpen(false)} />
            
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-80 bg-brand-cream border-r border-brand-gold/20 p-6 flex flex-col space-y-6 shadow-2xl overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b border-brand-gold/10 pb-4">
                <h3 className="font-serif font-bold uppercase tracking-wider text-brand-burgundy text-base flex items-center space-x-1.5">
                  <SlidersHorizontal className="h-4 w-4 text-brand-gold" />
                  <span>Filters</span>
                </h3>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 rounded-full text-brand-charcoal hover:text-brand-burgundy cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Price range */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-brand-charcoal/70">
                  <span>Max Price</span>
                  <span className="text-brand-burgundy font-semibold">₹{priceRange.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="3000"
                  max="100000"
                  step="1000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-brand-burgundy cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[9px] text-slate-400 font-semibold uppercase tracking-wider">
                  <span>Min: ₹3,000</span>
                  <span>Max: ₹1,00,000</span>
                </div>
              </div>

              {/* Sizes */}
              <div className="space-y-3 border-t border-brand-gold/10 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70">Select Size</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {filterSizes.map(size => {
                    const checked = selectedSizes.includes(size);
                    return (
                      <label key={size} className="flex items-center space-x-2 cursor-pointer font-medium text-brand-charcoal/80 hover:text-brand-burgundy">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleSizeToggle(size)}
                          className="accent-brand-burgundy rounded"
                        />
                        <span>{size}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-3 border-t border-brand-gold/10 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70">Select Color</h4>
                <div className="flex flex-col space-y-2 text-xs">
                  {filterColors.map(color => {
                    const checked = selectedColors.includes(color.keyword);
                    return (
                      <label key={color.keyword} className="flex items-center space-x-2 cursor-pointer font-medium text-brand-charcoal/80 hover:text-brand-burgundy">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleColorToggle(color.keyword)}
                          className="accent-brand-burgundy rounded"
                        />
                        <span>{color.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-brand-gold/10 pt-4 flex gap-3">
                <button
                  onClick={() => {
                    handleResetFilters();
                    setIsMobileFilterOpen(false);
                  }}
                  className="flex-1 py-2.5 border border-brand-burgundy text-brand-burgundy hover:bg-brand-burgundy hover:text-white rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Reset All
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
