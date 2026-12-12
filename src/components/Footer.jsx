import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-brand-cream font-sans border-t border-brand-gold/30">
      {/* Top Newsletter / Brand Banner */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-b border-brand-cream/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-brand-gold uppercase">Join the Meenakshi Club</h3>
            <p className="text-sm text-brand-cream/70 mt-2 font-light">
              Subscribe to receive exclusive invitations to private handloom sales, new arrivals catalog, and styling edits.
            </p>
          </div>
          <form className="flex max-w-md w-full" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 min-w-0 px-4 py-3 bg-brand-cream/5 border border-brand-gold/30 text-brand-cream placeholder-brand-cream/40 focus:outline-none focus:border-brand-gold text-sm rounded-l"
              required
            />
            <button
              type="submit"
              className="bg-brand-gold hover:bg-brand-gold-light text-brand-charcoal font-semibold uppercase tracking-wider text-xs px-6 py-3 rounded-r transition-all duration-300 shadow-sm cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand Summary */}
        <div className="space-y-6">
          <div className="flex flex-col items-start select-none">
            <span className="font-serif text-2xl font-bold tracking-widest text-brand-gold uppercase">Meenakshi</span>
            <span className="text-[10px] tracking-[0.25em] font-medium text-brand-cream/60 uppercase -mt-1 pl-0.5">Silks</span>
          </div>
          <p className="text-sm text-brand-cream/60 font-light leading-relaxed">
            Crafting and weaving the finest pure Kanjeevaram and Banarasi handlooms for three generations. Rooted in tradition, tailored for the modern woman.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-brand-cream/5 rounded-full hover:bg-brand-gold hover:text-brand-charcoal transition-all text-brand-cream/70 cursor-pointer">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 bg-brand-cream/5 rounded-full hover:bg-brand-gold hover:text-brand-charcoal transition-all text-brand-cream/70 cursor-pointer">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 bg-brand-cream/5 rounded-full hover:bg-brand-gold hover:text-brand-charcoal transition-all text-brand-cream/70 cursor-pointer">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Collections Links */}
        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-gold mb-6">Collections</h4>
          <ul className="space-y-3.5 text-sm font-light text-brand-cream/70">
            <li><Link to="/shop?category=women" className="hover:text-brand-gold transition-colors">Women's Collection</Link></li>
            <li><Link to="/shop?category=men" className="hover:text-brand-gold transition-colors">Men's Handlooms</Link></li>
            <li><Link to="/shop?category=kids" className="hover:text-brand-gold transition-colors">Kids' Wear</Link></li>
            <li><Link to="/shop?new=true" className="hover:text-brand-gold transition-colors">New Arrivals</Link></li>
          </ul>
        </div>

        {/* Brand Information */}
        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-gold mb-6">Heritage & Help</h4>
          <ul className="space-y-3.5 text-sm font-light text-brand-cream/70">
            <li><a href="#" className="hover:text-brand-gold transition-colors">Our Weavers & Story</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Fabric & Zari Care Guide</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Terms & Privacy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-gold mb-6">Our Flagship Store</h4>
          <ul className="space-y-4 text-sm font-light text-brand-cream/70">
            <li className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-brand-gold flex-shrink-0 mt-0.5" />
              <span>
                108, Mahatma Gandhi Road, Near MG Road Metro, Bengaluru, Karnataka 560001
              </span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="h-4 w-4 text-brand-gold flex-shrink-0" />
              <span>+91 80 4123 4567</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="h-4 w-4 text-brand-gold flex-shrink-0" />
              <span>care@meenakshisilks.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-black/40 border-t border-brand-cream/5 text-xs text-brand-cream/45 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
          <p>© {currentYear} Meenakshi Silks Pvt. Ltd. All rights reserved.</p>
          <div className="flex space-x-6">
            <span>Handloom Mark Certified</span>
            <span>Silk Mark Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
