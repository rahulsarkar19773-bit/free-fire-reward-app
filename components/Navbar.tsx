
import React from 'react';
import { AppState, View } from '../types';

interface NavbarProps {
  state: AppState;
  onMenuClick: () => void;
  onGiftClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ state, onMenuClick, onGiftClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-4 py-3 flex items-center justify-between shadow-lg">
      <div className="flex items-center space-x-3">
        {/* The '3 dot/line' menu button */}
        <button 
          onClick={onMenuClick}
          className="w-10 h-10 flex items-center justify-center text-slate-400 active:text-blue-400 active:scale-90 transition-all rounded-xl hover:bg-slate-900 border border-transparent active:border-slate-800"
          aria-label="Menu"
        >
          <i className="fa-solid fa-bars-staggered text-xl"></i>
        </button>
        <span className="font-gaming font-black text-xl tracking-tighter text-white drop-shadow-sm select-none">
          Diamondly
        </span>
      </div>
      
      <div className="flex items-center space-x-3">
        <div className="bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 flex items-center space-x-2 shadow-inner group">
          <i className="fa-solid fa-gem text-blue-400 text-sm animate-pulse"></i>
          <span className="text-white font-gaming font-bold text-sm tracking-wide">{state.coins}</span>
          <button 
            onClick={() => window.location.reload()} 
            className="text-slate-500 hover:text-blue-400 active:rotate-180 transition-all duration-500 ml-1"
          >
            <i className="fa-solid fa-rotate-right text-xs"></i>
          </button>
        </div>
        <button 
          onClick={onGiftClick}
          className="relative active:scale-90 transition-transform p-2 bg-slate-900 rounded-xl border border-slate-800"
        >
          <i className="fa-solid fa-gift text-red-500 text-lg"></i>
          <span className="absolute top-1 right-1 bg-blue-500 w-2 h-2 rounded-full border-2 border-slate-950 animate-ping"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
