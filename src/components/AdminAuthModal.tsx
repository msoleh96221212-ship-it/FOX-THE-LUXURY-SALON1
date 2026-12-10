import { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, X, Loader2, KeyRound } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSalonCms } from '../context/SalonCmsContext';

export function AdminAuthModal() {
  const { authModalOpen, closeAuthModal, signInSuccess } = useSalonCms();
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [email, setEmail] = useState('admin@foxluxurysalon.in');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shakeCount, setShakeCount] = useState(0);

  useEffect(() => {
    if (!authModalOpen) return;
    setErrorMsg(null);
    setPassword('');
    setConfirmPassword('');
    setCheckingStatus(true);

    let cancelled = false;
    const loadStatus = async () => {
      try {
        const res = await fetch('/api/admin/status');
        const data = (await res.json()) as {
          configured?: boolean;
          emailHint?: string;
        };
        if (cancelled) return;
        setConfigured(Boolean(data.configured));
        if (data.emailHint) setEmail(data.emailHint);
      } catch {
        if (!cancelled) setConfigured(true);
      } finally {
        if (!cancelled) setCheckingStatus(false);
      }
    };
    void loadStatus();
    return () => {
      cancelled = true;
    };
  }, [authModalOpen]);

  useEffect(() => {
    if (!authModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [authModalOpen, closeAuthModal]);

  const triggerError = (msg: string) => {
    setErrorMsg(msg);
    setShakeCount((c) => c + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);

    if (!configured && password.trim() !== confirmPassword.trim()) {
      triggerError('Passwords do not match. Please re-enter to confirm.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = configured ? '/api/admin/login' : '/api/admin/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password: password.trim(),
        }),
      });
      const data = (await res.json()) as {
        token?: string;
        email?: string;
        error?: string;
        needsSetup?: boolean;
      };

      if (!res.ok || !data.token) {
        if (data.needsSetup) setConfigured(false);
        triggerError(data.error || 'Authentication failed. Please check your credentials.');
        return;
      }

      signInSuccess(data.token, data.email || email.trim());
    } catch {
      triggerError('Could not reach the FOX Studio authentication server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-auth-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="fixed inset-0 bg-[#060608]/80 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            key={`auth-card-${shakeCount}`}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              x: shakeCount > 0 ? [0, -8, 8, -5, 5, 0] : 0,
            }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ duration: shakeCount > 0 ? 0.36 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full sm:max-w-md rounded-t-[32px] sm:rounded-[28px] liquid-glass-sheet border-t sm:border border-white/20 px-6 pt-3 pb-safe sm:p-7"
          >
            <div
              aria-hidden="true"
              className="w-10 h-1.5 rounded-full bg-white/25 mx-auto mb-3 sm:hidden"
            />
            <button
              type="button"
              onClick={closeAuthModal}
              aria-label="Close Partner & Staff sign-in"
              className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center liquid-glass-tile text-[#DDD7CE] hover:text-[#E5C158] hover:border-[#E5C158]/60 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C158]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>FOX Partner &amp; Staff Portal</span>
            </div>

            <h2
              id="partner-auth-title"
              className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#F8F6F2]"
            >
              {configured ? 'Studio CMS Sign In' : 'Initialize Staff Access'}
            </h2>

            <p className="mt-1.5 text-xs sm:text-sm text-[#DDD7CE] leading-relaxed">
              {configured
                ? 'Sign in with your FOX partner credentials to customize every headline, service, photo, review, and branch live.'
                : 'First-time studio setup: create your Partner & Staff password (8+ characters) to unlock Live Edit Mode. For production, configure ADMIN_PASSWORD in Settings > Secrets.'}
            </p>

            {checkingStatus ? (
              <div className="py-10 flex items-center justify-center gap-2.5 text-xs text-[#9E968C]">
                <Loader2 className="w-4 h-4 text-[#D4AF37] animate-spin" />
                <span>Checking studio portal status...</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="staff-email"
                    className="block text-xs text-[#9E968C] mb-1.5"
                  >
                    Staff Email
                  </label>
                  <input
                    id="staff-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@foxluxurysalon.in"
                    className="w-full min-h-[46px] rounded-2xl bg-white/[0.06] border border-white/[0.15] px-4 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#9E968C] focus:outline-none focus:border-[#D4AF37]/65"
                  />
                </div>

                <div>
                  <label
                    htmlFor="staff-password"
                    className="block text-xs text-[#9E968C] mb-1.5"
                  >
                    {configured ? 'Password' : 'Create Studio Password (min 8 chars)'}
                  </label>
                  <div className="relative">
                    <input
                      id="staff-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={configured ? 1 : 8}
                      autoComplete={configured ? 'current-password' : 'new-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter studio password"
                      className="w-full min-h-[46px] rounded-2xl bg-white/[0.06] border border-white/[0.15] pl-4 pr-11 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#9E968C] focus:outline-none focus:border-[#D4AF37]/65"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-[#9E968C] hover:text-[#E8CF7A] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {!configured && (
                  <div>
                    <label
                      htmlFor="staff-password-confirm"
                      className="block text-xs text-[#9E968C] mb-1.5"
                    >
                      Confirm Studio Password
                    </label>
                    <input
                      id="staff-password-confirm"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full min-h-[46px] rounded-2xl bg-white/[0.06] border border-white/[0.15] px-4 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#9E968C] focus:outline-none focus:border-[#D4AF37]/65"
                    />
                  </div>
                )}

                {errorMsg && (
                  <div className="rounded-2xl bg-[#251517] border border-[#D9A79C]/45 px-3.5 py-2.5 text-xs text-[#F2C7BE]">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-sheen min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C55B] to-[#C8A22B] text-[#08080A] text-sm font-semibold hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] disabled:opacity-60 transition-all cursor-pointer"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : configured ? (
                    <Lock className="w-4 h-4" />
                  ) : (
                    <KeyRound className="w-4 h-4" />
                  )}
                  <span>
                    {submitting
                      ? 'Verifying...'
                      : configured
                        ? 'Enter Partner & Staff Studio'
                        : 'Set Password & Open Studio'}
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
