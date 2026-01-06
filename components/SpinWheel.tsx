
import React, { useState, useEffect } from 'react';
import { AppState } from '../types';
import AdBanner from './AdBanner';

interface SpinWheelProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  onBack: () => void;
  onAddCoins: (amount: number, action: string) => void;
  playSound: (url: string) => void;
}

const SpinWheel: React.FC<SpinWheelProps> = ({ state, setState, onBack, onAddCoins, playSound }) => {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [winResult, setWinResult] = useState<{ val: number; text: string; icon: string } | null>(null);
  const [isWinnerPulse, setIsWinnerPulse] = useState(false);

  const rewards = [
    { type: 'diamond', val: 10, color: '#ef4444' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#10b981' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#3b82f6' }, 
    { type: 'diamond', val: 20, color: '#f59e0b' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#6366f1' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#334155' }, 
    { type: 'diamond', val: 15, color: '#ec4899' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#06b6d4' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#475569' }, 
    { type: 'diamond', val: 50, color: '#8b5cf6' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#f97316' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#1d4ed8' }, 
    { type: 'diamond', val: 5, color: '#22c55e' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#334155' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#dc2626' }, 
    { type: 'diamond', val: 100, color: '#eab308' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#475569' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#f43f5e' }, 
    { type: 'diamond', val: 200, color: '#10b981' }, 
    { type: 'loss', val: 0, emoji: '😭', color: '#334155' }, 
  ];

  const spin = () => {
    if (spinning || state.spinsLeft <= 0) return;
    setSpinning(true);
    setShowResult(false);
    setIsWinnerPulse(false);
    
    // Play spin sound (mechanical clutter)
    playSound('https://assets.mixkit.co/active_storage/sfx/125/125-preview.mp3');

    const extraDegree = Math.floor(Math.random() * 360);
    const totalRotation = rotation + (360 * 10) + extraDegree;
    setRotation(totalRotation);

    const finalDegreeNormalized = (360 - (totalRotation % 360)) % 360;
    const segmentSize = 360 / rewards.length;
    const segmentIndex = Math.floor(finalDegreeNormalized / segmentSize);
    const result = rewards[segmentIndex];

    setTimeout(() => {
      setSpinning(false);
      setIsWinnerPulse(true);
      setWinResult({
        val: result.val,
        text: result.type === 'diamond' ? `${result.val}💎🥳` : '😭 Try Again!',
        icon: result.type === 'diamond' ? 'fa-gem' : 'fa-face-frown-open'
      });
      
      if (result.val > 0) {
        playSound('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3'); // Win
      } else {
        playSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'); // Lose
      }

      setTimeout(() => {
        setShowResult(true);
      }, 1000);

      setState(prev => ({ ...prev, spinsLeft: prev.spinsLeft - 1 }));
    }, 4000);
  };

  const claimReward = () => {
    if (winResult && winResult.val > 0) {
      onAddCoins(winResult.val, "Lucky Spin Reward");
    } else {
      playSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
    }
    setShowResult(false);
    setIsWinnerPulse(false);
  };

  return (
    <div className="p-4 flex flex-col items-center min-h-full bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-20 animate-twinkle"
            style={{
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: 2 + Math.random() * 3 + 's'
            }}
          ></div>
        ))}
      </div>

      <div className="w-full flex items-center justify-between mb-8 relative z-10">
        <button onClick={onBack} className="text-slate-400 text-xl p-2 hover:text-white transition-colors">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="text-white font-gaming font-bold text-2xl tracking-tight italic">Spin To Win</div>
        <button className="bg-slate-900 w-10 h-10 rounded-full flex items-center justify-center border border-slate-800 text-blue-400">
           <i className="fa-solid fa-circle-question"></i>
        </button>
      </div>

      <div className="flex justify-between w-full px-2 mb-10 items-center relative z-10">
        <div className="text-slate-400 font-bold text-xs uppercase tracking-widest">
          SPIN LEFT: <span className="text-white ml-2 text-sm">{state.spinsLeft}</span>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl px-5 py-2 flex items-center space-x-3 shadow-inner">
          <i className="fa-solid fa-gem text-blue-400 text-sm"></i>
          <span className="text-white font-black text-sm tracking-tight">{state.coins}</span>
        </div>
      </div>

      <div className="relative mt-4 mb-14 z-10">
        <div className={`absolute -top-4 left-1/2 -translate-x-1/2 z-30 text-3xl text-[#22c55e] drop-shadow-[0_2px_8px_rgba(34,197,94,0.6)] ${spinning ? 'animate-tick' : ''}`}>
           <i className="fa-solid fa-caret-down"></i>
        </div>

        <div 
          className={`w-[320px] h-[320px] rounded-full border-[10px] border-amber-500 shadow-[0_0_60px_rgba(245,158,11,0.3)] relative overflow-hidden bg-slate-900 ${isWinnerPulse ? 'animate-wheel-stop' : ''}`}
          style={{ 
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 4s cubic-bezier(0.15, 0, 0.15, 1)' : 'none'
          }}
        >
          {rewards.map((reward, i) => {
            const angle = 360 / rewards.length;
            const rotate = i * angle;
            const skew = 90 - angle;
            return (
              <div 
                key={i} 
                className="absolute top-0 right-0 w-1/2 h-1/2 origin-bottom-left overflow-hidden border-l border-white/10"
                style={{ 
                  transform: `rotate(${rotate}deg) skewY(-${skew}deg)`, 
                  backgroundColor: reward.color 
                }}
              >
                <div 
                  className="absolute bottom-0 left-0 w-[200%] h-[200%] flex items-center justify-center"
                  style={{ 
                    transform: `skewY(${skew}deg) rotate(${angle / 2}deg)` 
                  }}
                >
                  <div className="flex flex-col items-center justify-center transform -translate-y-[60%]">
                    {reward.type === 'diamond' ? (
                      <div className="flex flex-col items-center leading-none">
                        <span className="text-white font-gaming font-black text-[9px] mb-0.5">{reward.val}💎</span>
                        <span className="text-[10px]">🥳</span>
                      </div>
                    ) : (
                      <span className="text-[20px] drop-shadow-md">{reward.emoji}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          
          <div className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-slate-950 border-[4px] border-amber-500 z-10 shadow-2xl flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></div>
          </div>
        </div>
      </div>

      <button 
        disabled={spinning || state.spinsLeft <= 0}
        onClick={spin}
        className={`w-72 bg-[#22c55e] hover:bg-[#16a34a] text-white font-gaming font-black py-5 rounded-3xl shadow-[0_10px_0_#15803d] transition-all transform active:translate-y-1 active:shadow-none mb-10 relative z-10 ${spinning ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:scale-105'}`}
      >
        {spinning ? 'SPINNING...' : 'SPIN NOW'}
      </button>

      <AdBanner />

      {showResult && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="bg-white rounded-[40px] p-10 w-full max-w-xs text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-300">
             <div className="flex flex-col items-center">
                <div className="relative mb-4">
                   <div className="absolute inset-0 bg-amber-400 blur-2xl opacity-30 animate-pulse"></div>
                   <i className={`fa-solid ${winResult?.val === 0 ? 'fa-face-frown text-slate-400' : 'fa-gem text-blue-500'} text-7xl drop-shadow-xl`}></i>
                </div>
                <h3 className="text-4xl font-gaming font-black text-slate-950 mb-1 uppercase tracking-tighter">
                  {winResult?.val === 0 ? 'OOPS!' : 'WINNER!'}
                </h3>
                <div className="flex items-center justify-center space-x-2">
                   <span className="text-3xl font-gaming font-bold text-slate-800 italic">{winResult?.text}</span>
                </div>
             </div>

             {winResult?.val && winResult.val > 0 ? (
               <button 
                onClick={claimReward}
                className="w-full bg-[#06b6d4] hover:bg-[#0891b2] text-white rounded-3xl py-5 px-4 flex items-center justify-between shadow-xl transform active:scale-95 transition-all overflow-hidden"
               >
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mr-3 shadow-inner">
                      <i className="fa-solid fa-gift text-cyan-500 text-xl"></i>
                    </div>
                    <span className="font-black text-2xl italic tracking-tighter">CLAIM</span>
                  </div>
                  <div className="bg-white/20 px-3 py-1.5 rounded-xl text-[10px] font-black flex items-center space-x-1">
                     <span>ADS</span>
                     <i className="fa-solid fa-rectangle-ad text-xs"></i>
                  </div>
               </button>
             ) : (
               <button 
                onClick={() => {setShowResult(false); setIsWinnerPulse(false); playSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');}}
                className="w-full bg-slate-950 text-white rounded-3xl py-5 font-black text-xl tracking-tight shadow-xl transform active:scale-95 transition-all uppercase"
               >
                TRY AGAIN
               </button>
             )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes tick {
          0%, 100% { transform: translateX(-50%) rotate(0deg); }
          50% { transform: translateX(-50%) rotate(-12deg); }
        }
        .animate-tick {
          animation: tick 0.08s linear infinite;
        }
        @keyframes wheel-stop {
          0% { transform: rotate(var(--tw-rotate)) scale(1); }
          50% { transform: rotate(var(--tw-rotate)) scale(1.08); filter: brightness(1.2); }
          100% { transform: rotate(var(--tw-rotate)) scale(1); }
        }
        .animate-wheel-stop {
          animation: wheel-stop 0.6s ease-out;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.5); }
        }
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SpinWheel;
