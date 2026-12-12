import React, { useState } from 'react';
import { Mail, ArrowRight, AlertCircle, Info } from 'lucide-react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMsg('Please enter your email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address (e.g. user@example.com).');
      return;
    }

    setInfoMsg('Customer sign-in is being upgraded and will be available shortly.');
  };

  return (
    <div className="w-full font-sans">
      {/* Header Info */}
      <div className="text-center space-y-1 mb-6">
        <div className="inline-flex p-3 rounded-full bg-brand-cream border border-brand-gold/20 text-brand-burgundy mb-2">
          <Mail className="h-6 w-6" />
        </div>
        <h3 className="font-serif text-xl font-bold text-brand-burgundy uppercase tracking-wider">
          Customer Sign In
        </h3>
        <p className="text-xs text-brand-charcoal/60 font-light">
          Enter your email to sign in to your Meenakshi Silks account
        </p>
      </div>

      {/* Error Alert Message */}
      {errorMsg && (
        <div className="mb-4 p-3 rounded bg-red-50 border border-red-200 text-red-700 text-xs flex items-start space-x-2 animate-fadeIn">
          <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
          <span className="flex-1 font-medium">{errorMsg}</span>
        </div>
      )}

      {/* Info Alert Message */}
      {infoMsg && (
        <div className="mb-4 p-3 rounded bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start space-x-2 animate-fadeIn">
          <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span className="flex-1 font-medium">{infoMsg}</span>
        </div>
      )}

      {/* Email Sign In Form UI */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[10px] font-bold text-brand-charcoal/70 uppercase tracking-wider block mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMsg) setErrorMsg('');
                if (infoMsg) setInfoMsg('');
              }}
              required
              autoFocus
              placeholder="yourname@example.com"
              className="w-full pl-9 pr-4 py-2.5 border border-brand-gold/30 rounded text-xs bg-brand-cream/30 focus:outline-none focus:border-brand-burgundy focus:bg-white text-brand-charcoal transition-all"
            />
            <Mail className="absolute left-3 top-3 h-4 w-4 text-brand-gold" />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-md"
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
