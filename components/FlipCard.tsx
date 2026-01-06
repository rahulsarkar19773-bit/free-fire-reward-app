
import React, { useState, useEffect } from 'react';
import { AppState } from '../types';

interface FlipCardProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  onBack: () => void;
  onAddCoins: (amount: number, action: string) => void;
  playSound: (url: string) => void;
}

const FlipCard: React.FC<FlipCardProps> = ({ state, setState, onBack, onAddCoins, playSound }) => {
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [cardRewards, setCardRewards] = useState<number[]>(new Array(9).fill(0));
  const [showModal, setShowModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Initialize random rewards
  useEffect(() => {
    if (!showModal && flippedIndices.length === 0) {
      const newRewards = Array.from({ length: 9 }, () => Math.floor(Math.random() * 50) + 10);
      setCardRewards(newRewards);
    }
  }, [showModal, flippedIndices.length]);

  const cards = [
    { color: 'bg-[#ff758c]' }, { color: 'bg-[#9890e3]' }, { color: 'bg-[#ff9a9e]' },
    { color: 'bg-[#ff758c]' }, { color: 'bg-[#9890e3]' }, { color: 'bg-[#ff9a9e]' },
    { color: 'bg-[#ff758c]' }, { color: 'bg-[#9890e3]' }, { color: 'bg-[#ff9a9e]' }
  ];

  const handleFlip = (index: number) => {
    if (flippedIndices.includes(index) || flippedIndices.length >= 3 || state.flipsLeft <= 0 || isProcessing) return;

    setIsProcessing(true);
    // Play a distinct "reveal" sound
    playSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
    
    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 3) {
      setTimeout(() => {
        playSound('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3');
        setShowModal(true);
        setIsProcessing(false);
      }, 1000);
    } else {
      setIsProcessing(false);
    }
  };

  const totalReward = flippedIndices.reduce((sum, idx) => sum + cardRewards[idx], 0);

  const claim = () => {
    onAddCoins(totalReward, "Flip Card Reward");
    const now = Date.now();
    setState(prev => ({ 
      ...prev, 
      flipsLeft: prev.flipsLeft - 1,
      lastFlipTimestamp: (prev.flipsLeft - 1 === 0) ? now : prev.lastFlipTimestamp
    }));
    setFlippedIndices([]);
    setShowModal(false);
  };

  const prizes = [
    { name: "8% OFF", img: "https://api.dicebear.com/7.x/shapes/svg?seed=p1" },
    { name: "17% OFF", img: "https://api.dicebear.com/7.x/shapes/svg?seed=p2" },
    { name: "17% OFF", img: "https://api.dicebear.com/7.x/shapes/svg?seed=p3" },
    { name: "10% OFF", img: "https://api.dicebear.com/7.x/shapes/svg?seed=p4" },
    { name: "GIFT", img: "https://api.dicebear.com/7.x/shapes/svg?seed=p5" }
  ];

  const isDepleted = state.flipsLeft <= 0;

  return (
    <div className="min-h-full flex flex-col bg-gradient-to-b from-[#7e8ff7] via-[#a8c0ff] to-[#fbc2eb] relative overflow-hidden">
      {/* Background Animated Sparkles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="absolute animate-pulse" style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 10}px`,
            animationDelay: `${i * 0.5}s`
          }}>
            <i className="fa-solid fa-star text-white"></i>
          </div>
        ))}
      </div>

      {/* Floating Cross (X) Button */}
      <button 
        onClick={onBack} 
        className="absolute top-4 right-4 z-50 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-lg active:scale-90 transition-all"
      >
        <i className="fa-solid fa-xmark text-white text-xl"></i>
      </button>

      {/* Custom Header */}
      <div className="relative pt-6 px-4 pb-2 z-10">
         <div className="absolute top-4 left-4 flex space-x-2">
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/30 text-white shadow-sm active:scale-95 transition-all">
               <i className="fa-solid fa-question"></i>
            </button>
         </div>

         <div className="flex items-center justify-center space-x-4">
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=coin1" className="w-10 h-10 drop-shadow-lg animate-bounce" alt="Coin" />
            <h1 className="text-2xl font-gaming font-black text-[#ff9800] uppercase tracking-tighter drop-shadow-[0_2px_0_rgba(255,255,255,1)]">
              FLIP & WIN
            </h1>
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=coin2" className="w-10 h-10 drop-shadow-lg animate-bounce" alt="Coin" style={{ animationDelay: '0.5s' }} />
         </div>
      </div>

      <div className="flex-1 px-4 py-8 flex flex-col items-center z-10">
        <div className="grid grid-cols-3 gap-x-4 gap-y-6 max-w-xs mx-auto">
          {cards.map((card, idx) => {
            const isFlipped = flippedIndices.includes(idx);
            return (
              <div 
                key={idx}
                onClick={() => handleFlip(idx)}
                className="perspective-1000 w-24 aspect-[2/3] cursor-pointer"
              >
                <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                  {/* Card Back */}
                  <div className={`absolute inset-0 ${card.color} rounded-[20px] border-[3px] border-white/40 flex flex-col items-center justify-center p-2 text-white shadow-[0_8px_0_rgba(0,0,0,0.1)] backface-hidden`}>
                    <span className="text-[10px] font-black mb-1 opacity-90 tracking-tighter uppercase italic">Lucky</span>
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-2 shadow-inner">
                       <i className="fa-solid fa-gem text-2xl animate-pulse" style={{ color: card.color.replace('bg-[', '').replace(']', '') }}></i>
                    </div>
                    <div className="w-full bg-white/30 rounded-full py-1 text-center font-black text-[10px] uppercase tracking-widest italic border border-white/20">
                       Flip
                    </div>
                  </div>
                  
                  {/* Card Front with WINNING ANIMATION */}
                  <div className={`absolute inset-0 bg-white rounded-[20px] flex flex-col items-center justify-center border-[3px] border-blue-400 backface-hidden rotate-y-180 shadow-xl overflow-hidden`}>
                    {isFlipped && (
                       <>
                         <div className="absolute inset-0 bg-blue-400/10 animate-reveal-sparkle pointer-events-none"></div>
                         <i className="fa-solid fa-gem text-blue-500 text-xl mb-1 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] animate-bounce-short"></i>
                         <span className="text-slate-900 font-gaming font-black text-lg animate-fade-up">
                           {cardRewards[idx]}
                         </span>
                       </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Turns Remaining Indicator */}
        <div className="mt-8 flex flex-col items-center">
           <div className={`
             flex items-center space-x-3 px-6 py-2.5 rounded-full border-2 transition-all duration-500
             ${isDepleted 
                ? 'bg-slate-900/80 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
                : 'bg-white/30 backdrop-blur-md border-white/40 shadow-lg'}
           `}>
             <i className={`
               fa-solid ${isDepleted ? 'fa-clock animate-pulse' : 'fa-hand-pointer'} 
               ${isDepleted ? 'text-red-500' : 'text-blue-600'}
             `}></i>
             <span className={`
               font-gaming font-bold text-sm tracking-tighter uppercase
               ${isDepleted ? 'text-red-500 line-through' : 'text-slate-900'}
             `}>
               Turns: {state.flipsLeft}/3
             </span>
           </div>
           {!isDepleted && (
             <p className="text-[9px] text-blue-900 font-black uppercase tracking-[0.2em] mt-2 opacity-60">
               Choose 3 cards for a massive reward
             </p>
           )}
        </div>
      </div>

      {/* Prizes Section */}
      <div className="px-2 pb-8 z-10">
        <div className="bg-[#8b9efc]/60 backdrop-blur-md rounded-[32px] p-6 pt-10 relative border-4 border-[#7e8ff7] shadow-xl">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-amber-500 px-8 py-1.5 rounded-full border-b-4 border-amber-700 shadow-lg">
             <span className="text-white font-gaming font-bold text-[10px] uppercase tracking-[0.2em]">Daily Rewards</span>
          </div>

          <div className="flex overflow-x-auto space-x-4 pb-2 no-scrollbar">
            {prizes.map((p, i) => (
              <div key={i} className="flex-shrink-0 w-20 bg-white rounded-2xl p-2 border border-slate-200 shadow-sm relative overflow-hidden group">
                <div className="absolute top-1 left-1 bg-blue-500 text-white text-[6px] px-1 font-bold rounded">{p.name}</div>
                <img src={p.img} className="w-full h-12 object-contain mt-2 group-hover:scale-110 transition-transform" alt="Prize" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white rounded-[40px] p-10 w-full max-w-xs text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-300 relative overflow-hidden">
             {/* Modal Background Glow */}
             <div className="absolute -top-20 -left-20 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
             
             <div className="flex flex-col items-center relative z-10">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-2 shadow-inner border border-blue-100 animate-bounce">
                  <i className="fa-solid fa-gem text-blue-500 text-4xl drop-shadow-md"></i>
                </div>
                <h3 className="text-4xl font-gaming font-black text-slate-950 uppercase tracking-tighter italic">BOOM!</h3>
                <div className="flex items-center justify-center space-x-2 bg-blue-50 px-6 py-2.5 rounded-full border border-blue-100 mt-2">
                   <span className="text-3xl font-gaming font-bold text-blue-600 tracking-tighter">+{totalReward}</span>
                   <span className="text-blue-400 font-bold uppercase text-[10px] tracking-widest">Diamonds</span>
                </div>
             </div>

             <button 
              onClick={claim}
              className="w-full bg-[#06b6d4] hover:bg-[#0891b2] text-white rounded-[24px] py-5 px-4 flex items-center justify-between shadow-xl transform active:scale-95 transition-all overflow-hidden border-b-4 border-cyan-800"
             >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mr-3">
                    <i className="fa-solid fa-gift text-white"></i>
                  </div>
                  <span className="font-black text-2xl italic tracking-tighter uppercase">CLAIM NOW</span>
                </div>
                <div className="bg-white/20 px-2 py-1 rounded-lg text-[10px] font-black flex items-center space-x-1 uppercase tracking-tighter">
                   <span>ADS</span>
                   <i className="fa-solid fa-rectangle-ad"></i>
                </div>
             </button>
          </div>
        </div>
      )}

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        @keyframes reveal-sparkle {
          0% { box-shadow: inset 0 0 0px 0px rgba(59, 130, 246, 0); background-color: rgba(59, 130, 246, 0); }
          50% { box-shadow: inset 0 0 20px 10px rgba(59, 130, 246, 0.4); background-color: rgba(59, 130, 246, 0.1); }
          100% { box-shadow: inset 0 0 0px 0px rgba(59, 130, 246, 0); background-color: rgba(59, 130, 246, 0); }
        }
        .animate-reveal-sparkle {
          animation: reveal-sparkle 0.8s ease-out forwards;
        }

        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-short {
          animation: bounce-short 0.5s ease-out 1;
        }

        @keyframes fade-up {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fade-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default FlipCard;
