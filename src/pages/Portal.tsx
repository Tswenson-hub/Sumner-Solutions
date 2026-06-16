import { useState, useEffect } from 'react';
import { supabase, supabaseConfigured } from '@/lib/supabase';
import { Link } from 'react-router-dom';
import type { User } from '@supabase/supabase-js';

export default function Portal() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!supabase) {
      setError('Authentication is not configured yet. Please contact us.');
      return;
    }

    if (authMode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
    } else {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
      } else {
        setMessage('Check your email for a confirmation link.');
      }
    }
  };

  const handleLogout = async () => {
    await supabase?.auth.signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center">
        <div className="text-[#141414]/40 text-[16px]">Loading...</div>
      </div>
    );
  }

  // Logged-in dashboard
  if (user) {
    return (
      <div className="min-h-screen bg-[#f5f5f0]">
        <div className="p-4 md:p-6 pb-0 md:pb-0">
          <div className="relative overflow-hidden rounded-[24px] bg-[#141414] min-h-[calc(100vh-48px)] flex flex-col">
            {/* Nav */}
            <nav className="relative z-10 flex items-center justify-between px-8 md:px-12 py-6">
              <Link to="/" className="text-white text-[20px] font-semibold tracking-tight hover:opacity-80 transition-opacity">
                Sumner Solutions
              </Link>
              <button
                onClick={handleLogout}
                className="px-5 py-2.5 bg-white/10 text-white text-[14px] font-medium rounded-full border border-white/10 hover:bg-white/20 transition-all duration-200"
              >
                Log Out
              </button>
            </nav>

            {/* Dashboard content */}
            <div className="flex-1 flex items-center justify-center px-8 md:px-12 pb-12">
              <div className="text-center max-w-lg">
                <h1 className="text-white text-[36px] md:text-[48px] font-bold tracking-tight mb-4">
                  Welcome
                </h1>
                <p className="text-white/50 text-[17px] mb-2">
                  {user.email}
                </p>
                <div className="mt-8 p-6 rounded-2xl border border-white/8 bg-white/[0.03]">
                  <p className="text-white/40 text-[15px] leading-relaxed">
                    Your client portal is being set up. We'll notify you when your dashboard is ready.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-6 text-center">
          <p className="text-[13px] text-[#141414]/40">&copy; {new Date().getFullYear()} Sumner Solutions</p>
        </div>
      </div>
    );
  }

  // Login / Signup form
  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <div className="p-4 md:p-6 pb-0 md:pb-0">
        <div className="relative overflow-hidden rounded-[24px] bg-[#141414] min-h-[calc(100vh-48px)] flex flex-col">
          {/* Ambient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/15 via-purple-400/5 to-transparent blur-3xl" />
          </div>

          {/* Nav */}
          <nav className="relative z-10 flex items-center justify-between px-8 md:px-12 py-6">
            <Link to="/" className="text-white text-[20px] font-semibold tracking-tight hover:opacity-80 transition-opacity">
              Sumner Solutions
            </Link>
            <Link
              to="/"
              className="text-white/50 hover:text-white/80 transition-colors duration-200 text-[15px]"
            >
              Back to Home
            </Link>
          </nav>

          {/* Form */}
          <div className="relative z-10 flex-1 flex items-center justify-center px-8 md:px-12 pb-12">
            <div className="w-full max-w-sm">
              <div className="text-center mb-8">
                <h1 className="text-white text-[36px] md:text-[44px] font-bold tracking-tight mb-2">
                  Client Portal
                </h1>
                <p className="text-white/40 text-[15px]">
                  {authMode === 'login' ? 'Sign in to access your dashboard' : 'Create your account'}
                </p>
              </div>

              {!supabaseConfigured && (
                <div className="mb-6 p-4 rounded-xl border border-amber-400/20 bg-amber-400/5 text-center">
                  <p className="text-amber-300/80 text-[13px]">
                    Portal setup in progress. Authentication will be available soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleAuth} className="space-y-4">
                <div>
                  <label className="block text-white/40 text-[13px] mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-5 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-white text-[15px] placeholder-white/25 focus:outline-none focus:border-white/25 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-white/40 text-[13px] mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full px-5 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-white text-[15px] placeholder-white/25 focus:outline-none focus:border-white/25 transition-colors"
                    placeholder="••••••••"
                  />
                </div>

                {error && (
                  <p className="text-red-400/80 text-[13px]">{error}</p>
                )}
                {message && (
                  <p className="text-emerald-400/80 text-[13px]">{message}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-white text-[#141414] text-[15px] font-semibold rounded-xl hover:bg-white/90 transition-all duration-200 mt-2"
                >
                  {authMode === 'login' ? 'Sign In' : 'Create Account'}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode(authMode === 'login' ? 'signup' : 'login');
                      setError('');
                      setMessage('');
                    }}
                    className="text-white/30 hover:text-white/60 text-[13px] transition-colors duration-200"
                  >
                    {authMode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 text-center">
        <p className="text-[13px] text-[#141414]/40">&copy; {new Date().getFullYear()} Sumner Solutions</p>
      </div>
    </div>
  );
}
