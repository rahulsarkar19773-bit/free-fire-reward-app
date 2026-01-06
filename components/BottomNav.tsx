
import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { view: View.HOME, label: 'Home', icon: 'fa-house' },
    { view: View.REDEEM, label: 'Game Coin', icon: 'fa-diamond' },
    { view: View.PROFILE, label: 'My Account', icon: 'fa-user' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-xl border-t border-slate-900 px-6 py-4 flex items-center justify-between md:rounded-b-[2.5rem]">
      {navItems.map((item) => {
        const isActive = currentView === item.view;
        return (
          <button
            key={item.label}
            onClick={() => onViewChange(item.view)}
            className={`flex flex-col items-center space-y-1 transition-all group active:scale-90 ${isActive ? 'text-blue-500' : 'text-slate-500'}`}
          >
            <i className={`fa-solid ${item.icon} text-lg ${isActive ? 'scale-110' : 'group-hover:text-slate-300'} transition-transform`}></i>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'opacity-100' : 'opacity-60'}`}>
              {item.label}
            </span>
            {isActive && <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>}
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
