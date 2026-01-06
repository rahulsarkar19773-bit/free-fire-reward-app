
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-950">
      <div className="relative w-48 h-48 mb-8">
        <div className="absolute inset-0 rounded-full border-t-4 border-blue-500 animate-spin"></div>
        <div className="absolute inset-4 rounded-full border-b-4 border-purple-500 animate-spin-slow"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="fa-solid fa-gem text-5xl text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]"></i>
        </div>
      </div>
      <h1 className="text-4xl font-gaming font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent animate-pulse">
        DIAMONDLY
      </h1>
      <p className="mt-4 text-slate-400 font-medium tracking-widest text-sm">LOADING ASSETS...</p>
      
      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
