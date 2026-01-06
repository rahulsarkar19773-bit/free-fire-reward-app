
import React, { useState } from 'react';
import { AppState } from '../types.ts';
import AdBanner from './AdBanner.tsx';

interface ScratchCardProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  onBack: () => void;
  onAddCoins: (amount: number, action: string) => void;
  playSound: (url: string) => void;
}

const ScratchCard: React.FC<ScratchCardProps> = ({ state, setState, onBack, onAddCoins, playSound }) => {
  const [scratched, setScratched] = useState(false);
  const [reward, setReward] = useState(0);
  const [loading, setLoading] = useState(false);

  const startScratch = () => {
    if (scratched || state.scratchesLeft <= 0 || loading) return;
    setLoading(true);
    playSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
    setTimeout(() => {
      const win = Math.floor(Math.random() * 50) + 10;
      setReward(win);
      setScratched(true);
      setLoading(false);
      setState(prev => ({ ...prev, scratchesLeft: prev.scratchesLeft - 1 }));
      playSound('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3');
    }, 1500);
  };

  const claim = () => {
    onAddCoins(reward, "Scratch Card Reward");
    setScratched(false);
    setReward(0);
  };

  return (
    <div className="p-4 space-y-8 flex flex-col items-center min-h-full bg-slate-950">
      <div className="w-full flex items-center justify-between mb-4">
        <button onClick={onBack} className="text-slate-400 text-xl"><i className="fa-solid fa-arrow-left"></i></button>
        <div className="text-white font-gaming font-bold text-lg tracking-wider">Scratch To Win</div>
        <div className="bg-slate-900 w-10 h-10 rounded-full flex items-center justify-center border border-slate-800 text-blue-400">
           <i className="fa-solid fa-circle-question"></i>
        </div>
      </div>

      <div className="flex justify-between w-full px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500">
        <span>Scratch Left: <span className="text-white ml-1">{state.scratchesLeft}</span></span>
        <div className="bg-slate-900 border border-slate-800 rounded-full px-4 py-1 flex items-center space-x-2">
          <i className="fa-solid fa-gem text-blue-400"></i>
          <span className="text-white">{state.coins}</span>
        </div>
      </div>

      <div className="relative w-72 h-72 bg-white rounded-2xl overflow-hidden border-8 border-slate-800 shadow-2xl p-2">
        <div 
          onClick={startScratch}
          className="w-full h-full relative cursor-pointer"
        >
          {loading ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin"></div>
                <p className="text-slate-600 text-[10px] font-bold uppercase tracking-tighter">Creating a New Scratch, Please wait...</p>
             </div>
          ) : !scratched ? (
            <div className="absolute inset-0 bg-amber-400 rounded-lg flex flex-col items-center justify-center overflow-hidden">
               <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
               <div className="relative">
                 <i className="fa-solid fa-gem text-white text-5xl drop-shadow-lg animate-pulse"></i>
               </div>
               <span className="mt-4 font-gaming font-black text-white text-xl uppercase italic drop-shadow-md">Scratch Here</span>
            </div>
          ) : (
            <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-4">
               <div className="relative mb-2">
                  <i className="fa-solid fa-gem text-blue-500 text-6xl"></i>
                  <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] px-1 rounded font-bold">WON!</div>
               </div>
               <div className="text-5xl font-gaming font-black text-slate-900">{reward}</div>
               <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-2">Coins Reward</div>
            </div>
          )}
        </div>
      </div>

      <AdBanner />

      {scratched && !loading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md">
          <div className="bg-white rounded-3xl p-8 w-full max-w-xs text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-300">
             <div className="flex flex-col items-center">
                <div className="relative mb-2 w-full flex justify-center">
                   <div className="absolute -top-10 scale-125">
                      <div className="relative">
                        <i className="fa-solid fa-ribbon text-7xl text-red-500"></i>
                        <span className="absolute top-6 left-0 right-0 text-white font-gaming font-black italic text-sm tracking-tighter">WIN</span>
                      </div>
                   </div>
                </div>
                <div className="mt-12 flex items-center space-x-2">
                   <span className="text-4xl font-gaming font-bold text-slate-900">{reward}</span>
                   <i className="fa-solid fa-gem text-blue-500 text-3xl"></i>
                </div>
             </div>

             <button 
              onClick={claim}
              className="w-full bg-[#06b6d4] hover:bg-[#0891b2] text-white rounded-full py-4 px-2 flex items-center justify-between shadow-lg transform active:scale-95 transition-all overflow-hidden"
             >
                <div className="flex items-center">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=luckycat" className="w-10 h-10 bg-slate-100 rounded-full p-1 mr-3" />
                  <span className="font-bold text-xl">Claim</span>
                </div>
                <div className="bg-white/20 px-2 py-1 rounded text-[10px] font-black flex items-center space-x-1">
                   <span>ADS</span>
                   <i className="fa-solid fa-rectangle-ad"></i>
                </div>
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScratchCard;
