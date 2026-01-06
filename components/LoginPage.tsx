
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface LoginPageProps {
  onLogin: (user: UserProfile) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [uid, setUid] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (uid.length < 5) {
      setError("UID must be at least 5 digits");
      return;
    }
    if (username.length < 3) {
      setError("Username is too short");
      return;
    }
    onLogin({ uid, username });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-8 bg-slate-950">
      <div className="w-full text-center mb-12">
        <i className="fa-solid fa-gamepad text-6xl text-purple-500 mb-4 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]"></i>
        <h2 className="text-3xl font-gaming font-bold text-white mb-2 uppercase tracking-tighter">WELCOME SOLDIER</h2>
        <p className="text-slate-400 text-sm">Enter your credentials to start earning</p>
      </div>

      <form onSubmit={handleSubmit} className="w-full space-y-6">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1 tracking-widest">FREE FIRE UID</label>
          <div className="relative">
            <i className="fa-solid fa-id-card absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input
              type="number"
              value={uid}
              onChange={(e) => setUid(e.target.value)}
              placeholder="e.g. 12498635655"
              className="w-full bg-slate-900 border border-slate-800 text-white rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1 tracking-widest">USERNAME</label>
          <div className="relative">
            <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. Legend_Gamer"
              className="w-full bg-slate-900 border border-slate-800 text-white rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
            />
          </div>
        </div>

        {error && <p className="text-red-500 text-xs text-center font-bold uppercase tracking-widest">{error}</p>}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-gaming font-bold py-4 rounded-2xl shadow-lg shadow-blue-900/40 transform active:scale-[0.98] transition-all uppercase tracking-widest"
        >
          START EARNING
        </button>
      </form>

      <div className="mt-12 text-center">
        <p className="text-slate-600 text-[10px] uppercase font-bold tracking-widest italic">
          Disclaimer: This app is for entertainment only.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
