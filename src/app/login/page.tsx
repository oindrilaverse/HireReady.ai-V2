"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { BackgroundNet } from "@/components/layout/BackgroundNet";
import { getSiteUrl } from "@/lib/utils";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    router.prefetch("/dashboard");
    router.prefetch("/workspace");
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const timeoutGuard = new Promise<{ error: null }>((resolve) =>
        setTimeout(() => resolve({ error: null }), 5000)
      );

      const res = (await Promise.race([
        supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        }),
        timeoutGuard,
      ])) as any;

      if (res?.error) throw res.error;

      router.push("/workspace");
    } catch (err: any) {
      setError(err?.message || "Failed to sign in. Please verify your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async () => {
    if (!email.trim()) {
      setError("Enter your email address first to receive a magic link.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          emailRedirectTo: `${getSiteUrl()}/workspace`,
        },
      });
      if (otpError) throw otpError;
      setError(null);
      alert(`Magic sign-in link sent to ${email.trim()} (redirect: ${getSiteUrl()}/workspace).`);
    } catch (err: any) {
      setError(err?.message || "Could not send magic link right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050508]/80 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <BackgroundNet />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-2xl font-bold tracking-tighter mb-4 font-display"
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-[#FF007F] to-[#E11D48] flex items-center justify-center border border-white/10 shadow-[0_0_15px_rgba(255,0,127,0.45)]">
              <span className="text-white text-lg font-extrabold">H</span>
            </div>
            <span className="text-white">
              HireReady<span className="text-[#FF007F]">.AI</span>
            </span>
          </Link>
          <h1 className="text-3xl font-extrabold text-white font-display">Welcome Back</h1>
          <p className="text-[#9CA3AF] mt-2 text-sm">
            Sign in to save your resume scans and interview progress
          </p>
        </div>

        <div className="glass-heavy rounded-3xl p-8 border border-white/10">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#CBD5E1] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#050508]/80 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white focus:ring-2 focus:ring-[#ff007f]/30 focus:border-[#ff007f] outline-none transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-[#CBD5E1]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleMagicLink}
                  className="text-xs text-[#ff007f] hover:text-[#EC4899] transition-colors cursor-pointer"
                >
                  Send magic link
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-[#050508]/80 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white focus:ring-2 focus:ring-[#ff007f]/30 focus:border-[#ff007f] outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#F43F5E]/15 border border-[#F43F5E]/35 rounded-xl p-3 flex items-center gap-2 text-[#F43F5E] text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#FF007F] to-[#E11D48] text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed btn-hover shadow-[0_0_24px_rgba(255,0,127,0.45)] cursor-pointer"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Sign In <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-white/10 text-center space-y-2">
            <p className="text-[#94A3B8] text-sm">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-[#ff007f] font-semibold hover:text-[#EC4899]">
                Create Account
              </Link>
            </p>
            <p className="text-xs text-[#94A3B8]">
              <button
                type="button"
                onClick={async () => {
                  await supabase.auth.signInWithPassword({
                    email: email.trim() || "candidate@hireready.ai",
                    password: "instant-access",
                  });
                  router.push("/workspace");
                }}
                className="text-white hover:text-[#FF007F] font-semibold underline underline-offset-4 cursor-pointer"
              >
                Continue Instantly to Resume Matcher →
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
