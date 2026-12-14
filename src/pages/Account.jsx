import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  ShoppingBag,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Calendar,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const formatDate = (isoDate) => {
  if (!isoDate) return '—';
  return new Date(isoDate).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export default function Account() {
  const { customerUser, updateCustomerProfile, logoutCustomer } = useAuth();
  const navigate = useNavigate();

  const initialName =
    customerUser?.userMetadata?.full_name ||
    customerUser?.userMetadata?.name ||
    '';
  const [fullName, setFullName] = useState(initialName);
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');

    const trimmed = fullName.trim();
    if (!trimmed) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    setSaving(true);
    try {
      await updateCustomerProfile({ fullName: trimmed });
      setStatusMsg('Your profile details have been updated.');
    } catch (error) {
      setErrorMsg(
        error?.message || 'Unable to update your profile right now.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await logoutCustomer();
      navigate('/', { replace: true });
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-gold/20 pb-6 mb-8">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold block">
            Customer Portal
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-burgundy uppercase tracking-wider mt-1">
            My Account
          </h1>
          <p className="text-xs text-brand-charcoal/70 mt-1">
            Manage your Meenakshi Silks profile and explore your orders.
          </p>
        </div>

        <button
          onClick={handleSignOut}
          disabled={signingOut}
          className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 border border-brand-burgundy text-brand-burgundy hover:bg-brand-burgundy hover:text-white rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
        >
          {signingOut ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <LogOut className="h-4 w-4" />
          )}
          <span>{signingOut ? 'Signing Out...' : 'Sign Out'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Summary Card */}
        <div className="bg-white rounded-xl border border-brand-gold/20 p-6 shadow-sm space-y-5">
          <div className="flex items-center space-x-3">
            <div className="h-12 w-12 rounded-full bg-brand-burgundy text-brand-cream flex items-center justify-center font-serif text-lg font-bold uppercase">
              {(customerUser?.name || 'M').charAt(0)}
            </div>
            <div className="min-w-0">
              <h2 className="font-serif text-base font-bold text-brand-burgundy truncate">
                {customerUser?.name}
              </h2>
              <p className="text-xs text-brand-charcoal/70 truncate">
                {customerUser?.email}
              </p>
            </div>
          </div>

          <div className="border-t border-brand-gold/15 pt-4 space-y-3 text-xs">
            <div className="flex items-center justify-between text-brand-charcoal/80">
              <span className="inline-flex items-center gap-1.5 text-brand-charcoal/60">
                <Mail className="h-3.5 w-3.5 text-brand-gold" />
                Verified Email
              </span>
              <span className="font-semibold text-emerald-700">Active</span>
            </div>
            <div className="flex items-center justify-between text-brand-charcoal/80">
              <span className="inline-flex items-center gap-1.5 text-brand-charcoal/60">
                <Calendar className="h-3.5 w-3.5 text-brand-gold" />
                Member Since
              </span>
              <span className="font-medium">
                {formatDate(customerUser?.createdAt)}
              </span>
            </div>
            <div className="flex items-center justify-between text-brand-charcoal/80">
              <span className="inline-flex items-center gap-1.5 text-brand-charcoal/60">
                <User className="h-3.5 w-3.5 text-brand-gold" />
                Last Sign In
              </span>
              <span className="font-medium">
                {formatDate(customerUser?.lastSignInAt)}
              </span>
            </div>
          </div>

          <div className="border-t border-brand-gold/15 pt-4 space-y-2">
            <Link
              to="/orders"
              className="w-full py-2.5 px-4 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                <span>View My Orders</span>
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/shop"
              className="w-full py-2.5 px-4 border border-brand-gold/40 text-brand-charcoal hover:border-brand-burgundy hover:text-brand-burgundy rounded text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Profile Edit Form */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-brand-gold/20 p-6 sm:p-8 shadow-sm">
          <h2 className="font-serif text-lg font-bold text-brand-burgundy uppercase tracking-wider mb-1">
            Personal Details
          </h2>
          <p className="text-xs text-brand-charcoal/60 mb-6">
            Keep your display name up to date for a personalized shopping experience.
          </p>

          {errorMsg && (
            <div className="mb-4 p-3 rounded bg-red-50 border border-red-200 text-red-700 text-xs flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {statusMsg && (
            <div className="mb-4 p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start space-x-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{statusMsg}</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-5 max-w-md">
            <div>
              <label className="text-[10px] font-bold text-brand-charcoal/70 uppercase tracking-wider block mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errorMsg) setErrorMsg('');
                  if (statusMsg) setStatusMsg('');
                }}
                placeholder="Enter your full name"
                className="w-full px-4 py-2.5 border border-brand-gold/30 rounded text-xs bg-brand-cream/30 focus:outline-none focus:border-brand-burgundy focus:bg-white text-brand-charcoal transition-all"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-brand-charcoal/70 uppercase tracking-wider block mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={customerUser?.email || ''}
                disabled
                className="w-full px-4 py-2.5 border border-brand-gold/20 rounded text-xs bg-slate-50 text-brand-charcoal/60 cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center space-x-2 disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
