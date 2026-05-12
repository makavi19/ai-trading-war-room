'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      // Mock mode bypass
      router.push('/dashboard');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (!error) {
      router.push('/dashboard');
    } else {
      alert(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-warroom-bg)]">
      <form onSubmit={handleLogin} className="w-full max-w-md p-8 bg-[var(--color-warroom-card)] rounded-xl border border-[var(--color-warroom-border)]">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">AI War Room Login</h2>
        {!supabase && (
           <div className="mb-4 p-3 bg-yellow-500/20 text-yellow-500 rounded border border-yellow-500/50 text-sm text-center">
             Running in Mock Mode. Click Login to bypass.
           </div>
        )}
        <div className="space-y-4">
          <div>
            <label className="text-sm text-zinc-400">Email</label>
            <input
              type="email"
              className="w-full p-2 rounded bg-zinc-900 border border-zinc-800 text-white mt-1 outline-none focus:border-[var(--color-warroom-neon)]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required={!!supabase}
            />
          </div>
          <div>
            <label className="text-sm text-zinc-400">Password</label>
            <input
              type="password"
              className="w-full p-2 rounded bg-zinc-900 border border-zinc-800 text-white mt-1 outline-none focus:border-[var(--color-warroom-neon)]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required={!!supabase}
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-[var(--color-warroom-neon)] hover:bg-blue-600 text-white">
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </div>
      </form>
    </div>
  );
}
