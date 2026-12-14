import React, { useState, useEffect } from 'react';
import {
  Mail,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_COOLDOWN_SECONDS = 60;

export default function LoginForm({ redirectTo = '/account' }) {
  const { sendMagicLink } = useAuth();

  const [email, setEmail] = useState('');
  const [linkSentTo, setLinkSentTo] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const submitMagicLink = async (targetEmail) => {
    setErrorMsg('');
    setInfoMsg('');
    setIsSubmitting(true);

    try {
      const normalized = targetEmail.trim().toLowerCase();
      await sendMagicLink(normalized, redirectTo);
      setEmail(normalized);
      setLinkSentTo(normalized);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      setInfoMsg(
        `We've sent a magic sign-in link to ${normalized}. Please check your inbox and click the link to continue.`
      );
    } catch (error) {
      setErrorMsg(
        error?.message || 'Unable to send magic link right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMsg('Please enter your email address.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address (e.g. user@example.com).');
      return;
    }

    await submitMagicLink(trimmedEmail);
  };

  const handleResendLink = async () => {
    if (resendCooldown > 0 || isSubmitting || !linkSentTo) return;
    await submitMagicLink(linkSentTo);
  };

  const handleUseDifferentEmail = () => {
    setLinkSentTo('');
    setErrorMsg('');
    setInfoMsg('');
    setResendCooldown(0);
  };

  return (
    <div className="w-full font-sans">
      {/* Header Info */}
      <div className="text-center space-y-1 mb-6">
        <div className="inline-flex p-3 rounded-full bg-brand-cream border border-brand-gold/20 text-brand-burgundy mb-2">
          {linkSentTo ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : (
            <Mail className="h-6 w-6" />
          )}
        </div>
        <h3 className="font-serif text-xl font-bold text-brand-burgundy uppercase tracking-wider">
          {linkSentTo ? 'Check Your Email' : 'Customer Sign In'}
        </h3>
        <p className="text-xs text-brand-charcoal/60 font-light">
          {linkSentTo
            ? `Click the magic link sent to ${linkSentTo} to sign in`
            : 'Enter your email to receive a magic sign-in link for your Meenakshi Silks account'}
        </p>
      </div>

      {/* Error Alert Message */}
      {errorMsg && (
        <div className="mb-4 p-3 rounded bg-red-50 border border-red-200 text-red-700 text-xs flex items-start space-x-2 animate-fadeIn">
          <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
          <span className="flex-1 font-medium">{errorMsg}</span>
        </div>
      )}

      {/* Confirmation Alert Message */}
      {infoMsg && (
        <div className="mb-4 p-3 rounded bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start space-x-2 animate-fadeIn">
          <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span className="flex-1 font-medium">{infoMsg}</span>
        </div>
      )}

      {!linkSentTo ? (
        /* Magic Link Email Form UI */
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
                disabled={isSubmitting}
                placeholder="yourname@example.com"
                className="w-full pl-9 pr-4 py-2.5 border border-brand-gold/30 rounded text-xs bg-brand-cream/30 focus:outline-none focus:border-brand-burgundy focus:bg-white text-brand-charcoal transition-all disabled:opacity-60"
              />
              <Mail className="absolute left-3 top-3 h-4 w-4 text-brand-gold" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending Magic Link...</span>
              </>
            ) : (
              <>
                <span>Send Magic Link</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        /* Magic Link Sent State */
        <div className="space-y-4">
          <button
            type="button"
            onClick={handleResendLink}
            disabled={resendCooldown > 0 || isSubmitting}
            className="w-full py-3 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending Magic Link...</span>
              </>
            ) : (
              <>
                <RotateCcw className="h-4 w-4" />
                <span>
                  {resendCooldown > 0
                    ? `Resend Link in ${resendCooldown}s`
                    : 'Resend Magic Link'}
                </span>
              </>
            )}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={handleUseDifferentEmail}
              disabled={isSubmitting}
              className="text-[11px] text-brand-charcoal/70 hover:text-brand-burgundy font-medium underline underline-offset-2 cursor-pointer disabled:opacity-50"
            >
              Use a different email address
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
