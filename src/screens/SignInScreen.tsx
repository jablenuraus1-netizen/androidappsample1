import React, { useState } from 'react';
import { useComalo } from '../context/ComaloContext';
import { ArrowRight, Mail, Lock, User as UserIcon } from 'lucide-react';

export const SignInScreen: React.FC = () => {
  const { navigate, showMessage } = useComalo();
  const [email, setEmail] = useState('maya@comalo.app');
  const [password, setPassword] = useState('********');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    showMessage('Welcome back, Maya!');
    navigate('Home');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12 max-w-md mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-white mb-2 flex items-center gap-3">
          <span className="w-3.5 h-3.5 rounded-full bg-orange-500 inline-block" />
          Sign in to Comalo
        </h1>
        <p className="text-sm text-stone-400">Order faster, rack up reward points & save your favorites.</p>
      </div>

      <form onSubmit={handleSignIn} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1.5">Email Address</label>
          <div className="relative">
            <Mail className="w-5 h-5 text-stone-500 absolute left-3.5 top-3.5" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-3.5 pl-11 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1.5">Password</label>
          <div className="relative">
            <Lock className="w-5 h-5 text-stone-500 absolute left-3.5 top-3.5" />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-3.5 pl-11 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-4 rounded-xl font-bold bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2 transition-all"
        >
          <span>Sign In</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>

      <div className="mt-8 text-center">
        <button
          onClick={() => {
            showMessage('Signed in as guest');
            navigate('Home');
          }}
          className="text-sm font-semibold text-stone-400 hover:text-white underline decoration-stone-600 underline-offset-4"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
};
