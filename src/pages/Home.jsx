import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, PRODUCTS } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Star, Heart, Award, ShieldCheck, Mail, Phone, MapPin, Calendar, Clock, Sparkles, Check } from 'lucide-react';

export default function Home() {
  // Filters for women's wear specifically
  const womenProducts = PRODUCTS.filter(
    (p) => p.category !== 'men' && p.category !== 'kids'
  );

  const newArrivals = womenProducts.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = womenProducts.filter((p) => p.rating >= 4.8 && !p.isNew).slice(0, 4);
  const specialOffers = womenProducts.filter((p) => p.discountPrice !== null).slice(0, 4);

  // Featured Product Detail
  const featuredProduct = PRODUCTS.find((p) => p.id === 'lehenga-velvet-1') || PRODUCTS[0];

  // Appointment Form States
  const [appointmentForm, setAppointmentForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '11:00 AM',
    service: 'Bridal Saree Consultation'
  });
  const [isApptBooked, setIsApptBooked] = useState(false);

  const handleBookAppt = (e) => {
    e.preventDefault();
    if (appointmentForm.name && appointmentForm.phone && appointmentForm.date) {
      setIsApptBooked(true);
      setTimeout(() => {
        setIsApptBooked(false);
        setAppointmentForm({
          name: '',
          phone: '',
          date: '',
          time: '11:00 AM',
          service: 'Bridal Saree Consultation'
        });
      }, 4000);
    }
  };

  return (
    <div className="space-y-20 pb-20 font-sans">
      
      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative h-[85vh] min-h-[550px] w-full overflow-hidden bg-brand-charcoal">
        <div className="absolute inset-0 bg-black/45 z-10" />
        <img
          src="/assets/hero_banner.png"
          alt="Meenakshi Silks Luxury Saree Banner"
          className="absolute inset-0 h-full w-full object-cover object-center scale-105"
        />

        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-2xl space-y-6"
          >
            <span className="text-brand-gold text-xs sm:text-sm font-bold uppercase tracking-[0.35em] flex items-center gap-1.5">
              <Sparkles className="h-4.5 w-4.5 text-brand-gold" />
              <span>Weaving Elegance Since 1985</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-wide uppercase leading-tight">
              Unveil Your <br />
              <span className="text-gold-gradient font-black">Royal Elegance</span>
            </h1>
            <p className="text-brand-cream/80 text-sm sm:text-base font-light leading-relaxed max-w-lg">
              Explore handloomed mulberry silk Kanjeevarams, legacy Varanasi georgettes, and bespoke bridal lehengas crafted for the modern Indian woman.
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/shop?category=women"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold-light text-brand-charcoal font-bold uppercase tracking-wider text-xs rounded transition-all duration-300 shadow-lg text-center inline-block cursor-pointer"
              >
                Shop Women's Collection
              </Link>
              <Link
                to="/shop?new=true"
                className="px-7 py-4 border border-brand-gold/60 bg-black/30 hover:bg-brand-gold/20 text-brand-cream font-bold uppercase tracking-wider text-xs rounded transition-all duration-300 text-center inline-block cursor-pointer"
              >
                Explore New Arrivals
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">The Dressing Room</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-brand-burgundy uppercase">Shop by Category</h2>
          <div className="h-[1.5px] w-16 bg-brand-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden border border-brand-gold/10 hover:shadow-lg transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/15 to-transparent z-10 transition-opacity duration-300 group-hover:from-brand-burgundy/90" />
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 z-20 text-white flex flex-col justify-end h-full">
                <h3 className="font-serif text-sm sm:text-base font-bold tracking-wider uppercase text-brand-gold-light group-hover:text-white transition-colors">{category.name}</h3>
                <Link
                  to={`/shop?category=${category.id}`}
                  className="flex items-center space-x-1 text-[10px] font-bold uppercase tracking-wider text-brand-cream hover:text-brand-gold transition-colors pt-1 cursor-pointer"
                >
                  <span>Discover</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">Fresh Off the Looms</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-brand-burgundy uppercase">New Arrivals</h2>
          </div>
          <Link
            to="/shop?new=true"
            className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-brand-burgundy hover:text-brand-gold transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">Most Coveted Pieces</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-brand-burgundy uppercase">Best Sellers</h2>
          </div>
          <Link
            to="/shop"
            className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-brand-burgundy hover:text-brand-gold transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. SPECIAL OFFERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">Festive Concessions</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-brand-burgundy uppercase">Special Offers</h2>
          </div>
          <Link
            to="/shop?offers=true"
            className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-brand-burgundy hover:text-brand-gold transition-colors cursor-pointer"
          >
            <span>View Offers</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialOffers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. FEATURED COLLECTION SPOTLIGHT */}
      <section className="bg-brand-charcoal text-brand-cream py-20 px-4 sm:px-6 lg:px-8 border-y-2 border-brand-gold/30 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">Collection Spotlight</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-extrabold tracking-wide uppercase leading-tight">
              The Bridal Maharani Velvet Lehenga
            </h2>
            <div className="h-[1px] w-20 bg-brand-gold" />
            <p className="text-sm text-brand-cream/80 font-light leading-relaxed">
              Drape yourself in raw, timeless grandeur. Crafted from custom micro-velvet in deep crimson wine, this lehenga showcases dense zardosi and dabka hand embroidery, taking our master artisans over 180 hours of hand-guided stitchwork to finalize.
            </p>
            <div className="p-4 bg-brand-cream/5 rounded border border-brand-gold/10 space-y-2">
              <p className="text-xs italic text-brand-cream/70">"It felt heavy and luxurious, exactly like a royal family heirloom. The double dupattas complete the grand bridal look."</p>
              <div className="flex justify-between items-center text-[10px] font-bold uppercase text-brand-gold tracking-wide">
                <span>— Kriti S. (Verified Bride)</span>
                <span className="flex text-amber-400">★★★★★</span>
              </div>
            </div>
            
            <div className="pt-2">
              <Link
                to={`/product/${featuredProduct.id}`}
                className="px-8 py-3.5 bg-brand-gold hover:bg-brand-gold-light text-brand-charcoal font-bold uppercase tracking-wider text-xs rounded transition-all duration-300 cursor-pointer inline-block"
              >
                View Collection Masterpiece
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-lg overflow-hidden border border-brand-gold/30 aspect-[3/4]"
            >
              <img
                src={featuredProduct.images[0]}
                alt="Velvet lehenga fit"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="rounded-lg overflow-hidden border border-brand-gold/30 aspect-[3/4] mt-8"
            >
              <img
                src={featuredProduct.images[1] || "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"}
                alt="Velvet lehenga dupatta details"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE MEENAKSHI SILKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">The Standard of Pure Silk</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-brand-burgundy uppercase">Our Promise</h2>
          <div className="h-[1.5px] w-16 bg-brand-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 bg-white border border-brand-gold/10 rounded-lg text-center space-y-3.5 hover:shadow-md transition-shadow">
            <Award className="h-8 w-8 text-brand-gold mx-auto" />
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-charcoal">Pure Zari Guarantee</h3>
            <p className="text-xs text-brand-charcoal/60 font-light leading-relaxed">
              Every gold thread contains authenticated silver core wrapped in fine gold. Rigorous checks assure heirloom purity.
            </p>
          </div>

          <div className="p-6 bg-white border border-brand-gold/10 rounded-lg text-center space-y-3.5 hover:shadow-md transition-shadow">
            <Star className="h-8 w-8 text-brand-gold mx-auto" />
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-charcoal">Silk Mark Certified</h3>
            <p className="text-xs text-brand-charcoal/60 font-light leading-relaxed">
              We offer 100% genuine natural silk threads. All coordinates carry verified certification labels.
            </p>
          </div>

          <div className="p-6 bg-white border border-brand-gold/10 rounded-lg text-center space-y-3.5 hover:shadow-md transition-shadow">
            <Heart className="h-8 w-8 text-brand-gold mx-auto" />
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-charcoal">Fair Trade Looms</h3>
            <p className="text-xs text-brand-charcoal/60 font-light leading-relaxed">
              Direct sourcing supports handloom weavers in Varanasi and Kanchipuram, paying ethical wages.
            </p>
          </div>

          <div className="p-6 bg-white border border-brand-gold/10 rounded-lg text-center space-y-3.5 hover:shadow-md transition-shadow">
            <ShieldCheck className="h-8 w-8 text-brand-gold mx-auto" />
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-charcoal">Custom Fit Sizing</h3>
            <p className="text-xs text-brand-charcoal/60 font-light leading-relaxed">
              Enjoy tailored blouse stitching, fall/picot attachment, and waist sizing for wedding outfits.
            </p>
          </div>
        </div>
      </section>

      {/* 8. ABOUT THE STORE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold block">Our Roots</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold tracking-wide uppercase text-brand-burgundy leading-snug">
            Weaving Stories of Heritage & Pure Silk
          </h2>
          <div className="h-[1.5px] w-20 bg-brand-gold" />
          <p className="text-sm text-brand-charcoal/70 font-light leading-relaxed">
            Founded in the heritage temple town of Kanchipuram in 1985, Meenakshi Silks started as a modest cooperative of double-warp master weavers. Over three generations, we have grown to become a luxury fashion house, renowned for reviving forgotten traditional Indian weaves and patterns.
          </p>
          <p className="text-sm text-brand-charcoal/70 font-light leading-relaxed">
            Today, our collections extend beyond sarees to luxury lehengas, festive tiered cotton dresses, and brocade coordinates. Yet, our heart remains on the hand-operated loom, where every shuttle throw is a connection to our ancestry.
          </p>
          <div>
            <Link
              to="/shop?category=women"
              className="font-bold text-xs uppercase tracking-wider text-brand-burgundy hover:text-brand-gold flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <span>Explore Our Handlooms</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-brand-gold/20 shadow-md">
          <img
            src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80"
            alt="Handloom weaving threads"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-burgundy/10" />
        </div>
      </section>

      {/* 9. STORE / CONTACT & INTERACTIVE APPOINTMENT FORM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact info map column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">Visit Us</span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-brand-burgundy uppercase">The Flagship Salon</h2>
          </div>
          <p className="text-sm text-brand-charcoal/70 font-light leading-relaxed">
            Step into our sanctuary of pure silk on MG Road, Bengaluru. Browse thousands of weaves and receive individual styling advice from our design experts.
          </p>

          <ul className="space-y-4 text-sm font-light text-brand-charcoal/80">
            <li className="flex items-start space-x-3.5">
              <MapPin className="h-5 w-5 text-brand-gold flex-shrink-0 mt-0.5" />
              <span>108, Mahatma Gandhi Road, Near MG Road Metro, Bengaluru, Karnataka 560001</span>
            </li>
            <li className="flex items-center space-x-3.5">
              <Phone className="h-4 w-4 text-brand-gold flex-shrink-0" />
              <span>+91 80 4123 4567</span>
            </li>
            <li className="flex items-center space-x-3.5">
              <Mail className="h-4 w-4 text-brand-gold flex-shrink-0" />
              <span>care@meenakshisilks.com</span>
            </li>
            <li className="flex items-start space-x-3.5 border-t border-brand-gold/10 pt-3 text-xs">
              <Clock className="h-4.5 w-4.5 text-brand-gold flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-brand-charcoal">Store Timing:</span>
                <span className="font-light block mt-0.5">Mon - Sun: 10:30 AM to 08:30 PM (IST)</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Appointment booking form column */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-lg border border-brand-gold/15 shadow-sm space-y-5 relative">
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-brand-burgundy uppercase tracking-wider">Book a Styling Consultation</h3>
            <p className="text-xs text-brand-charcoal/50 font-light">Skip the line and book a dedicated bridal styling specialist in-store.</p>
          </div>

          <form onSubmit={handleBookAppt} className="space-y-4 text-xs text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-slate-500 uppercase tracking-wider block mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={appointmentForm.name}
                  onChange={(e) => setAppointmentForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-brand-burgundy bg-slate-50"
                  placeholder="e.g. Radhika Iyer"
                />
              </div>

              <div>
                <label className="font-bold text-slate-500 uppercase tracking-wider block mb-1">Contact Phone *</label>
                <input
                  type="tel"
                  required
                  value={appointmentForm.phone}
                  onChange={(e) => setAppointmentForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-brand-burgundy bg-slate-50"
                  placeholder="e.g. 9876543210"
                />
              </div>

              <div>
                <label className="font-bold text-slate-500 uppercase tracking-wider block mb-1">Preferred Date *</label>
                <input
                  type="date"
                  required
                  value={appointmentForm.date}
                  onChange={(e) => setAppointmentForm(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-brand-burgundy bg-slate-50 cursor-pointer"
                />
              </div>

              <div>
                <label className="font-bold text-slate-500 uppercase tracking-wider block mb-1">Consultation Service *</label>
                <select
                  value={appointmentForm.service}
                  onChange={(e) => setAppointmentForm(prev => ({ ...prev, service: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-brand-burgundy bg-slate-50 cursor-pointer"
                >
                  <option value="Bridal Saree Consultation">Bridal Saree Selection (60 mins)</option>
                  <option value="Lehenga Custom Fitting">Lehenga Custom Fittings (45 mins)</option>
                  <option value="Fabric & Zari Consultation">Pure Zari Fabric Consultation (30 mins)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-brand-burgundy hover:bg-brand-gold hover:text-brand-charcoal text-white rounded font-bold uppercase tracking-wider transition-all duration-300 shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Calendar className="h-4.5 w-4.5" />
              <span>Request Personal Appointment</span>
            </button>
          </form>

          {/* Appointment success message toast */}
          <AnimatePresence>
            {isApptBooked && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="absolute inset-0 bg-white/95 rounded-lg flex flex-col items-center justify-center text-center p-6 space-y-3 z-30"
              >
                <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-200">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-burgundy">Consultation Slot Requested!</h4>
                <p className="text-xs text-brand-charcoal/60 font-light max-w-xs">
                  Hi {appointmentForm.name}, we received your request for **{appointmentForm.service}** on **{appointmentForm.date}**. A stylist will text you to confirm.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
      
    </div>
  );
}
