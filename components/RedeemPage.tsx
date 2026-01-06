
import React from 'react';
import { AppState } from '../types.ts';
import AdBanner from './AdBanner.tsx';

interface RedeemPageProps {
  state: AppState;
  onRedeem: (cost: number, label: string) => void;
}

const RedeemPage: React.FC<RedeemPageProps> = ({ state, onRedeem }) => {
  const packages = [
    { cost: 2500, label: 'GET 25 DIAMONDS', color: 'bg-blue-600' },
    { cost: 5000, label: 'GET 50 DIAMONDS', color: 'bg-orange-600' },
    { cost: 6000, label: 'WEEKLY LITE', color: 'bg-red-600' },
    { cost: 7500, label: 'GET 75 DIAMONDS', color: 'bg-teal-600' },
    { cost: 10000, label: 'GET 115 DIAMONDS', color: 'bg-purple-600' },
    { cost: 12000, label: '2X WEEKLY LITE', color: 'bg-pink-600' },
    { cost: 17000, label: 'GET 240 DIAMONDS', color: 'bg-blue-800' },
    { cost: 34000, label: '2X WEEKLY MEMBERSHIP', color: 'bg-amber-600' },
    { cost: 55000, label: 'GET 580 DIAMONDS', color: 'bg-indigo-600' },
    { cost: 85000, label: 'GET 1060 DIAMONDS', color: 'bg-rose-600' },
    { cost: 110000, label: 'GET 1300 DIAMONDS', color: 'bg-cyan-600' },
    { cost: 220000, label: 'GET 2600 DIAMONDS', color: 'bg-violet-700' },
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-gaming font-black text-white uppercase tracking-tighter leading-none">REDEEM CENTER</h2>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Convert your hard-earned coins to Diamonds</p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-6">
        {packages.map((pkg, idx) => (
          <div 
            key={idx}
            onClick={() => onRedeem(pkg.cost, pkg.label)}
            className={`${pkg.color} rounded-[32px] p-6 flex flex-col items-center justify-center space-y-4 cursor-pointer transform active:scale-95 transition-all shadow-xl relative overflow-hidden`}
          >
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 -skew-y-12 origin-top-left"></div>
            
            <div className="relative z-10 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shadow-inner">
              <i className="fa-solid fa-gem text-white text-xl drop-shadow-md"></i>
            </div>

            <div className="relative z-10 flex flex-col items-center w-full">
              <div className="relative px-4 py-1 mb-1">
                 <span className="text-2xl font-gaming font-black text-white italic tracking-tighter drop-shadow-lg z-10 relative">
                   {pkg.cost}
                 </span>
                 <div className="absolute inset-0 border-2 border-red-500 rounded-full opacity-80 scale-110 -rotate-1"></div>
              </div>
              
              <div className="text-white font-gaming font-bold text-[9px] uppercase tracking-tight text-center leading-tight mt-2 opacity-90">
                {pkg.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      <AdBanner />

      <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800 text-center mt-4">
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest leading-relaxed">
          Disclaimer: This system is for entertainment only. New reward packages are updated weekly based on market value.
        </p>
      </div>
    </div>
  );
};

export default RedeemPage;
