import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { isCustomer, authLoading } = useAuth();
  const location = useLocation();

  const fromLocation = location.state?.from;
  const redirectTo = fromLocation?.pathname
    ? `${fromLocation.pathname}${fromLocation.search || ''}`
    : '/account';

  if (!authLoading && isCustomer) {
    return <Navigate to={redirectTo} replace />;
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-brand-cream/30">
      <div className="max-w-md w-full space-y-6">
        {/* Back to Home Link */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center text-xs font-semibold text-brand-charcoal/70 hover:text-brand-burgundy uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            <span>Return to Store</span>
          </Link>
        </div>

        {/* Card Container */}
        <div className="bg-white rounded-xl border border-brand-gold/20 p-6 sm:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-burgundy via-brand-gold to-brand-burgundy" />

          {/* Branding Banner */}
          <div className="text-center mb-6 border-b border-brand-gold/15 pb-4">
            <Link to="/" className="inline-block select-none">
              <span className="font-serif text-2xl font-bold tracking-widest text-brand-burgundy uppercase">
                Meenakshi
              </span>
              <span className="text-[10px] tracking-[0.3em] font-medium text-brand-gold uppercase block -mt-1">
                Silks
              </span>
            </Link>
          </div>

          {/* Login Form Component */}
          <LoginForm redirectTo={redirectTo} />

          {/* Luxury Banner */}
          <div className="mt-8 pt-4 border-t border-brand-gold/10 text-center">
            <p className="text-[10px] uppercase tracking-widest text-brand-gold font-bold flex items-center justify-center gap-1">
              <Sparkles className="h-3 w-3" />
              <span>Authentic Kanchipuram Handlooms</span>
              <Sparkles className="h-3 w-3" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
