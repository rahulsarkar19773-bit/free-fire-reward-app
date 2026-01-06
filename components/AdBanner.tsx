
import React from 'react';

const AdBanner: React.FC = () => {
  return (
    <div 
      onClick={() => alert("Special bonus offer unlocked! Complete your first task to claim.")}
      className="mt-6 mx-2 bg-[#fef3c7] rounded-2xl p-4 flex items-center justify-between shadow-xl cursor-pointer border-b-4 border-amber-300 transform active:scale-[0.98] transition-all relative overflow-hidden group"
    >
      {/* Glint Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"></div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 animate-pulse bg-amber-400/5 pointer-events-none transition-opacity"></div>
      
      <div className="flex flex-col relative z-10">
        <div className="flex items-center space-x-2">
           <span className="text-3xl font-gaming font-black text-slate-900 leading-none">৳100</span>
           <span className="bg-slate-900 text-white text-[7px] font-black px-1.5 py-0.5 rounded uppercase tracking-tighter">BONUS</span>
        </div>
        <span className="text-[9px] text-slate-600 font-bold uppercase tracking-widest mt-1">Claim your starting gift now!</span>
      </div>
      
      <div className="bg-slate-900 px-5 py-2.5 rounded-xl shadow-lg relative z-10">
        <span className="text-[10px] font-black text-white uppercase italic tracking-tighter">GET OFFER</span>
      </div>
      
      <div className="absolute -right-2 -top-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center border-4 border-[#fef3c7] shadow-md z-20">
         <span className="text-sm text-slate-900 font-black italic">৳</span>
      </div>

      <style>{`
        @keyframes shimmer-banner {
          0% { transform: translateX(-150%) skewX(-20deg); }
          20% { transform: translateX(150%) skewX(-20deg); }
          100% { transform: translateX(150%) skewX(-20deg); }
        }
        /* Auto glint every few seconds */
        .group::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          transform: translateX(-100%) skewX(-20deg);
          animation: shimmer-banner 5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default AdBanner;
