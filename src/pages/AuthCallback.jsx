import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, Loader2, Sparkles, ArrowLeft } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { consumeAuthRedirect, isCustomer } = useAuth();

  const [errorMsg, setErrorMsg] = useState('');
  const startedRef = useRef(false);
  const redirectedRef = useRef(false);

  const nextParam = searchParams.get('next');

  const completeRedirect = useCallback(() => {
    if (redirectedRef.current) return;
    redirectedRef.current = true;
    const targetPath = consumeAuthRedirect(nextParam);
    navigate(targetPath, { replace: true });
  }, [consumeAuthRedirect, navigate, nextParam]);

  useEffect(() => {
    if (isCustomer) {
      completeRedirect();
    }
  }, [completeRedirect, isCustomer]);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    let isMounted = true;

    const handleCallback = async () => {
      const hashString = window.location.hash.startsWith('#')
        ? window.location.hash.slice(1)
        : window.location.hash;
      const hashParams = new URLSearchParams(hashString);

      const urlError =
        searchParams.get('error_description') ||
        hashParams.get('error_description') ||
        searchParams.get('error') ||
        hashParams.get('error');

      if (urlError) {
        if (isMounted) {
          setErrorMsg(
            decodeURIComponent(urlError.replace(/\+/g, ' '))
          );
        }
        return;
      }

      try {
        // Check if detectSessionInUrl already established the session
        const { data: sessionData, error: sessionError } =
          await supabase.auth.getSession();

        if (sessionError) {
          throw sessionError;
        }

        if (sessionData?.session) {
          completeRedirect();
          return;
        }

        const authCode = searchParams.get('code');
        const tokenHash = searchParams.get('token_hash');
        const otpType = searchParams.get('type') || 'email';

        if (authCode) {
          const { data, error } =
            await supabase.auth.exchangeCodeForSession(authCode);
          if (error) throw error;
          if (data?.session) {
            completeRedirect();
            return;
          }
        } else if (tokenHash) {
          const { data, error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: otpType,
          });
          if (error) throw error;
          if (data?.session) {
            completeRedirect();
            return;
          }
        } else if (hashParams.get('access_token')) {
          // Wait briefly for Supabase's URL hash listener to finalize the session
          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            if (nextSession) {
              subscription.unsubscribe();
              completeRedirect();
            }
          });
          return;
        }

        if (isMounted) {
          setErrorMsg(
            'This sign-in link is invalid or has expired. Please request a new magic link.'
          );
        }
      } catch (error) {
        if (isMounted) {
          setErrorMsg(
            error?.message ||
              'Unable to complete sign in. Please request a new magic link.'
          );
        }
      }
    };

    handleCallback();

    return () => {
      isMounted = false;
    };
  }, [completeRedirect, searchParams]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-brand-cream/30 font-sans">
      <div className="max-w-md w-full space-y-6">
        <div className="bg-white rounded-xl border border-brand-gold/20 p-6 sm:p-10 shadow-xl relative overflow-hidden text-center">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-burgundy via-brand-gold to-brand-burgundy" />

          <div className="mb-6 border-b border-brand-gold/15 pb-4">
            <span className="font-serif text-2xl font-bold tracking-widest text-brand-burgundy uppercase block">
              Meenakshi
            </span>
            <span className="text-[10px] tracking-[0.3em] font-medium text-brand-gold uppercase block -mt-1">
              Silks
            </span>
          </div>

          {errorMsg ? (
            <div className="space-y-5">
              <div className="inline-flex p-3 rounded-full bg-red-50 border border-red-200 text-red-600">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-serif text-xl font-bold text-brand-burgundy uppercase tracking-wider">
                  Sign In Unsuccessful
                </h2>
                <p className="text-xs text-brand-charcoal/75 leading-relaxed">
                  {errorMsg}
                </p>
              </div>
              <Link
                to="/login"
                className="w-full py-3 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-charcoal rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 inline-flex items-center justify-center space-x-2 shadow-md"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Sign In</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-4 py-4">
              <Loader2 className="h-8 w-8 text-brand-burgundy animate-spin mx-auto" />
              <div className="space-y-1">
                <h2 className="font-serif text-xl font-bold text-brand-burgundy uppercase tracking-wider">
                  Signing You In
                </h2>
                <p className="text-xs text-brand-charcoal/65 font-light">
                  Verifying your Meenakshi Silks magic link and restoring your session...
                </p>
              </div>
            </div>
          )}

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
