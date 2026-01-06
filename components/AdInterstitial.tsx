
import React, { useState, useEffect } from 'react';

interface AdInterstitialProps {
  onClose: () => void;
}

const AdInterstitial: React.FC<AdInterstitialProps> = ({ onClose }) => {
  const [seconds, setSeconds] = useState(10); 
  const [canClose, setCanClose] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const adUrl = "https://www.effectivegatecpm.com/q7m07sggj?key=0febc73b4772d20c71652935f8240078";

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading && seconds > 0) {
      const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
      return () => clearTimeout(timer);
    } else if (!isLoading && seconds === 0) {
      setCanClose(true);
    }
  }, [seconds, isLoading]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-4"></div>
        <p className="text-white font-gaming font-bold text-sm tracking-widest uppercase animate-pulse">Loading Reward Content...</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col animate-in fade-in zoom-in duration-300">
      {/* HEADER */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-[10000] bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center space-x-3">
          <div className="bg-[#fbbf24] text-black text-[10px] font-black px-1.5 py-0.5 rounded shadow-[0_0_10px_rgba(251,191,36,0.3)]">AD</div>
          <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Sponsored</span>
        </div>
        
        {canClose ? (
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center active:scale-90 transition-all shadow-lg border-2 border-white/20"
          >
            <i className="fa-solid fa-xmark text-white text-xl"></i>
          </button>
        ) : (
          <div className="bg-black/60 px-5 py-2 rounded-full border border-white/20 backdrop-blur-md flex items-center space-x-2">
            <span className="text-white/80 text-[10px] font-black uppercase tracking-tighter">Skip in</span>
            <span className="text-white font-gaming font-bold text-xs min-w-[15px]">{seconds}s</span>
          </div>
        )}
      </div>

      {/* IFRAME CONTENT */}
      <div className="flex-1 w-full bg-slate-900">
         <iframe 
           src={adUrl} 
           className="w-full h-full border-none"
           title="Reward Ad"
           allow="autoplay"
         />
      </div>

      {/* Footer Info */}
      <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
        <p className="text-[9px] text-white/20 font-black uppercase tracking-[0.4em]">Secure Platform Verified</p>
      </div>
    </div>
  );
};

export default AdInterstitial;
