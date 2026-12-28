'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  KeyRound,
  LayoutDashboard,
  Eye,
  EyeOff,
  ArrowLeft,
} from 'lucide-react';

export default function PortalLookupPage() {
  const [mode, setMode] = useState<'client' | 'admin'>('client');
  const [token, setToken] = useState('');
  const [clientPin, setClientPin] = useState('');
  const [showClientPin, setShowClientPin] = useState(false);
  const [error, setError] = useState('');

  // Admin login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authError = params.get('authError');
    if (authError === 'google_not_configured') {
      setError('Google OAuth requires GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET in .env. Use email/token below or configure OAuth.');
    } else if (authError === 'no_account') {
      setError('No active Admin or Client Portal account was found for that Google email.');
    } else if (authError === 'google_failed') {
      setError('Google sign-in could not be completed. Please try again.');
    }
  }, []);

  const handleClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      setError('Please enter your project access token or code');
      return;
    }
    const clean = token.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    router.push(`/portal/${clean}`);
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Invalid admin credentials');
      }
      if (data.mustChangePassword) {
        router.push('/admin/login');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setAdminLoading(false);
    }
  };

  const GoogleIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );

  return (
    <div className="min-h-screen w-full bg-white p-3 sm:p-4 lg:p-5 grid grid-cols-1 lg:grid-cols-12 items-stretch">
      {/* LEFT PANEL — Seamless Cobalt Feature Showcase + 3D Studio Team */}
      <div className="lg:col-span-6 rounded-[24px] sm:rounded-[28px] bg-[#1954D6] text-white relative overflow-hidden flex flex-col justify-between min-h-[460px] lg:min-h-[calc(100vh-2.5rem)]">
        <div className="relative z-10 p-8 sm:p-11 pb-4">
          <Link href="/" className="inline-flex items-center mb-8 group">
            <img
              src="/nav-logo.png"
              alt="B Growth Solutions"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            {mode === 'client' ? (
              <>
                Track your
                <br />
                project growth
                <br />
                <span className="relative inline-block">
                  in real time.
                  <svg
                    viewBox="0 0 220 14"
                    fill="none"
                    className="w-full h-3 mt-1 text-blue-200/90"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 10.5C62 3.5 148 2 218 8.5"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </>
            ) : (
              <>
                Simplify
                <br />
                management with
                <br />
                <span className="relative inline-block">
                  our dashboard.
                  <svg
                    viewBox="0 0 240 14"
                    fill="none"
                    className="w-full h-3 mt-1 text-blue-200/90"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 10.5C68 3.5 162 2 238 8.5"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </>
            )}
          </h1>

          <p className="text-blue-100/95 text-sm sm:text-base leading-relaxed mt-5 max-w-md">
            {mode === 'client'
              ? 'View live sprint milestones, approved designs, and project deliverables in your private portal.'
              : 'Manage website projects, media, CRM, operations, and temporary client portals from one workspace.'}
          </p>
        </div>

        {/* 3D Clay Studio Team Illustration — Seamless Full-Width Blend */}
        <div className="relative z-10 mt-auto w-full flex justify-center items-end overflow-hidden">
          <img
            src="/images/portal-3d-team.jpg"
            alt="B Growth Solutions Studio Team"
            className="w-full h-[270px] sm:h-[330px] lg:h-[370px] object-cover object-top contrast-[1.08] saturate-[1.12] sm:contrast-100 sm:saturate-100 [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_100%)] sm:[mask-image:linear-gradient(to_bottom,transparent_0%,black_28%,black_100%)] sm:[-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_28%,black_100%)]"
          />
        </div>
      </div>

      {/* RIGHT PANEL — Clean White Form */}
      <div className="lg:col-span-6 px-6 py-8 sm:px-14 lg:px-20 flex flex-col justify-center max-w-xl mx-auto w-full">
        {/* Portal Mode Switcher */}
        <div className="flex items-center justify-center mb-6">
          <div className="inline-flex items-center p-1 rounded-full bg-[#F3F5F9] border border-slate-200/80">
            <button
              type="button"
              onClick={() => { setMode('client'); setError(''); }}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                mode === 'client'
                  ? 'bg-[#1853CF] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1420]'
              }`}
            >
              Client Portal
            </button>
            <button
              type="button"
              onClick={() => { setMode('admin'); setError(''); }}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                mode === 'admin'
                  ? 'bg-[#1853CF] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1420]'
              }`}
            >
              Admin Portal
            </button>
          </div>
        </div>

        {/* Welcome Heading */}
        <div className="text-center mb-7">
          <h2 className="text-2xl sm:text-[1.85rem] font-bold text-[#0B1420] tracking-tight">
            {mode === 'client' ? 'Client Portal' : 'Admin Portal'}
          </h2>
          <p className="text-xs text-slate-400 mt-1.5">
            {mode === 'client'
              ? 'Please enter your temporary project token'
              : 'Please login to your account'}
          </p>
        </div>

        {mode === 'client' ? (
          <form onSubmit={handleClientSubmit} className="space-y-4">
            <div>
              <input
                id="portal-token"
                type="text"
                value={token}
                onChange={(e) => { setToken(e.target.value); setError(''); }}
                placeholder="Project access token"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#F3F5F9] border border-transparent text-sm font-medium text-[#0B1420] placeholder:text-slate-400 focus:outline-none focus:border-[#1853CF]/40 focus:bg-white focus:ring-4 focus:ring-[#1853CF]/10 transition-all"
              />
            </div>

            <div className="relative">
              <input
                id="portal-pin"
                type={showClientPin ? 'text' : 'password'}
                value={clientPin}
                onChange={(e) => { setClientPin(e.target.value); setError(''); }}
                placeholder="Access PIN (if required)"
                className="w-full px-4 py-3.5 pr-11 rounded-2xl bg-[#F3F5F9] border border-transparent text-sm font-medium text-[#0B1420] placeholder:text-slate-400 focus:outline-none focus:border-[#1853CF]/40 focus:bg-white focus:ring-4 focus:ring-[#1853CF]/10 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowClientPin(!showClientPin)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Toggle access PIN visibility"
              >
                {showClientPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex justify-end">
              <Link
                href="/contact"
                className="text-xs font-medium text-slate-400 hover:text-[#1853CF] transition-colors"
              >
                Need an access token?
              </Link>
            </div>

            {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white font-semibold text-sm shadow-[0_12px_28px_rgba(24,83,207,0.28)] transition-all flex items-center justify-center gap-2"
            >
              <span>Open Client Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Divider */}
            <div className="relative py-2 flex items-center justify-center">
              <div className="border-t border-slate-200/80 w-full" />
              <span className="bg-white px-3 text-[11px] font-medium text-slate-400 whitespace-nowrap">
                Or Login with
              </span>
              <div className="border-t border-slate-200/80 w-full" />
            </div>

            {/* Direct Google Login */}
            <div>
              <a
                href="/api/auth/google"
                className="w-full py-2.5 px-3 rounded-2xl border border-slate-200/90 hover:border-[#1853CF]/40 hover:bg-[#F8FAFF] text-xs font-semibold text-[#0B1420] flex items-center justify-center gap-2 transition-all"
              >
                <GoogleIcon />
                <span>Continue with Google</span>
              </a>
            </div>
          </form>
        ) : (
          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <div>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="Email address"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#F3F5F9] border border-transparent text-sm font-medium text-[#0B1420] placeholder:text-slate-400 focus:outline-none focus:border-[#1853CF]/40 focus:bg-white focus:ring-4 focus:ring-[#1853CF]/10 transition-all"
              />
            </div>

            <div>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="Password"
                  className="w-full pl-4 pr-11 py-3.5 rounded-2xl bg-[#F3F5F9] border border-transparent text-sm font-medium text-[#0B1420] placeholder:text-slate-400 focus:outline-none focus:border-[#1853CF]/40 focus:bg-white focus:ring-4 focus:ring-[#1853CF]/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1853CF]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end mt-1.5">
                <Link href="/admin/login" className="text-[11px] font-medium text-slate-400 hover:text-[#1853CF]">
                  Forgot password?
                </Link>
              </div>
            </div>

            {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}

            <button
              type="submit"
              disabled={adminLoading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white font-semibold text-sm shadow-[0_12px_28px_rgba(24,83,207,0.28)] transition-all disabled:opacity-60"
            >
              {adminLoading ? 'Signing In...' : 'Login'}
            </button>

            {/* Divider */}
            <div className="relative py-2 flex items-center justify-center">
              <div className="border-t border-slate-200/80 w-full" />
              <span className="bg-white px-3 text-[11px] font-medium text-slate-400 whitespace-nowrap">
                Or Login with
              </span>
              <div className="border-t border-slate-200/80 w-full" />
            </div>

            {/* Direct Google Login + Open Dashboard */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="/api/auth/google"
                className="py-2.5 px-3 rounded-2xl border border-slate-200/90 hover:border-[#1853CF]/40 hover:bg-[#F8FAFF] text-xs font-semibold text-[#0B1420] flex items-center justify-center gap-2 transition-all"
              >
                <GoogleIcon />
                <span>Google</span>
              </a>
              <Link
                href="/admin"
                className="py-2.5 px-3 rounded-2xl border border-slate-200/90 hover:border-[#1853CF]/40 hover:bg-[#F8FAFF] text-xs font-semibold text-[#0B1420] flex items-center justify-center gap-1.5 transition-all"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#1853CF]" />
                <span>Dashboard</span>
              </Link>
            </div>
          </form>
        )}

        <div className="mt-7 text-center text-xs text-slate-400">
          <div>
            <Link href="/" className="inline-flex items-center gap-1 text-[11px] hover:text-[#1853CF] transition-colors">
              <ArrowLeft className="w-3 h-3" />
              <span>Back to B Growth Solutions website</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
