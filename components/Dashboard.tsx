
import React, { useState, useEffect } from 'react';
import { AppState, View, Task } from '../types';
import AdBanner from './AdBanner';
import DailyCalendar from './DailyCalendar';

interface DashboardProps {
  state: AppState;
  onViewChange: (view: View) => void;
  onWatchAd: () => void;
  onDailyCheckIn: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onViewChange, onWatchAd, onDailyCheckIn }) => {
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [cooldownPercent, setCooldownPercent] = useState<number>(0);
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [adCountdown, setAdCountdown] = useState(10);
  const [canCloseAd, setCanCloseAd] = useState(false);

  const adUrl = "https://www.effectivegatecpm.com/q7m07sggj?key=0febc73b4772d20c71652935f8240078";
  const cooldownPeriod = 24 * 60 * 60 * 1000; // 24 hours
  const isCooldown = state.lastAdWatchTimestamp && (Date.now() - state.lastAdWatchTimestamp < cooldownPeriod);

  useEffect(() => {
    if (isCooldown && state.lastAdWatchTimestamp) {
      const updateTimer = () => {
        const now = Date.now();
        const elapsed = now - state.lastAdWatchTimestamp!;
        const remaining = cooldownPeriod - elapsed;
        
        if (remaining <= 0) {
          setTimeLeft("");
          setCooldownPercent(100);
        } else {
          const hours = Math.floor(remaining / (1000 * 60 * 60));
          const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
          
          setTimeLeft(`${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`);
          setCooldownPercent((elapsed / cooldownPeriod) * 100);
        }
      };

      updateTimer();
      const interval = setInterval(updateTimer, 1000);
      return () => clearInterval(interval);
    } else {
      setCooldownPercent(100);
    }
  }, [isCooldown, state.lastAdWatchTimestamp]);

  const handleStartInlineAd = () => {
    if (isCooldown) return;
    setIsWatchingAd(true);
    setAdCountdown(10);
    setCanCloseAd(false);

    const timer = setInterval(() => {
      setAdCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanCloseAd(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCloseInlineAd = () => {
    setIsWatchingAd(false);
    onWatchAd();
  };

  const tasks: Task[] = [
    { 
      id: 'spin', 
      title: 'SPIN TO WIN', 
      description: 'Test your luck on the wheel', 
      reward: 500, 
      icon: 'fa-rotate', 
      gradient: 'from-blue-500 to-cyan-600',
      view: View.SPIN 
    },
    { 
      id: 'scratch', 
      title: 'SCRATCH & WIN', 
      description: 'Reveal hidden rewards', 
      reward: 200, 
      icon: 'fa-eraser', 
      gradient: 'from-pink-500 to-rose-600',
      view: View.SCRATCH 
    },
    { 
      id: 'flip', 
      title: 'FLIP CARDS', 
      description: 'Flip and find prizes', 
      reward: 300, 
      icon: 'fa-clone', 
      gradient: 'from-amber-500 to-orange-600',
      view: View.FLIP
    },
    { 
      id: 'referral', 
      title: 'INVITE FRIENDS', 
      description: 'Earn big for every referral', 
      reward: 1200, 
      icon: 'fa-user-group', 
      gradient: 'from-emerald-600 to-teal-700',
      view: View.REFERRAL
    }
  ];

  return (
    <div className="p-4 space-y-6 relative">
      {/* Inline Ad Overlay with Iframe */}
      {isWatchingAd && (
        <div className="fixed inset-0 z-[60] bg-black flex flex-col animate-in fade-in duration-300">
           {/* AD HEADER */}
           <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-[70] bg-gradient-to-b from-black/80 to-transparent">
              <div className="flex items-center space-x-3">
                 <div className="bg-[#fbbf24] text-black text-[10px] font-black px-1.5 py-0.5 rounded shadow-[0_0_10px_rgba(251,191,36,0.3)]">AD</div>
                 <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Sponsored</span>
              </div>
              
              {canCloseAd ? (
                 <button 
                   onClick={handleCloseInlineAd}
                   className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center active:scale-90 transition-all shadow-lg border-2 border-white/20"
                 >
                    <i className="fa-solid fa-xmark text-white text-xl"></i>
                 </button>
              ) : (
                 <div className="bg-black/60 px-5 py-2 rounded-full border border-white/20 backdrop-blur-md flex items-center space-x-2">
                    <span className="text-white/80 text-[10px] font-black uppercase tracking-tighter">Skip in</span>
                    <span className="text-white font-gaming font-bold text-xs min-w-[15px]">{adCountdown}s</span>
                 </div>
              )}
           </div>

           {/* IFRAME CONTENT */}
           <div className="flex-1 w-full bg-slate-900">
              <iframe 
                src={adUrl} 
                className="w-full h-full border-none"
                title="Ad Content"
                allow="autoplay"
              />
           </div>

           {/* Reward Progress Footer */}
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-xs px-6">
              <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-3 flex items-center justify-center space-x-3">
                 <div className={`w-2 h-2 rounded-full animate-ping ${canCloseAd ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                 <p className="text-[10px] text-white/80 font-black uppercase tracking-widest">
                   {canCloseAd ? 'Reward Unlocked!' : 'Wait 10s for Diamonds'}
                 </p>
              </div>
           </div>
        </div>
      )}

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden h-44 group cursor-pointer shadow-2xl shadow-blue-900/30 border border-slate-800">
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          alt="Diamond Chest Banner"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="flex items-center space-x-2 mb-1">
            <span className="bg-red-600 text-[9px] font-black px-2 py-0.5 rounded shadow-lg animate-pulse">LIVE EVENT</span>
            <span className="bg-blue-600 text-[9px] font-black px-2 py-0.5 rounded shadow-lg">HOT</span>
          </div>
          <h3 className="text-2xl font-gaming font-black text-white uppercase tracking-tighter drop-shadow-md">
            FREE WEEKLY BUNDLE
          </h3>
          <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-0.5">Limited Time Offer</p>
        </div>
      </div>

      <DailyCalendar state={state} onCheckIn={onDailyCheckIn} />

      <div className="space-y-3">
        {/* Enhanced Watch Ad Button with Strict 24h Cooldown Progress */}
        <div 
           onClick={!isCooldown ? handleStartInlineAd : undefined}
           className={`relative overflow-hidden p-6 rounded-2xl text-center shadow-lg border border-white/10 transition-all duration-700 ${
             isCooldown 
             ? 'bg-slate-900 border-slate-800 cursor-not-allowed opacity-90' 
             : 'bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 border-b-4 border-b-blue-800 cursor-pointer active:scale-[0.97] animate-subtle-pulse shadow-[0_0_20px_rgba(59,130,246,0.3)]'
           }`}
        >
          {/* Progress Bar Background */}
          {isCooldown && (
            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-slate-950/50">
              <div 
                className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)] transition-all duration-1000" 
                style={{ width: `${cooldownPercent}%` }}
              ></div>
            </div>
          )}

          {!isCooldown && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full animate-shimmer-smooth"></div>
            </div>
          )}
          
          <div className="flex flex-col items-center justify-center relative z-10">
            <div className="flex items-center space-x-4">
              <div className="relative">
                {!isCooldown && <div className="absolute inset-0 bg-white/20 rounded-full animate-ping-slow"></div>}
                <i className={`fa-solid ${isCooldown ? 'fa-lock text-slate-500' : 'fa-play-circle text-white'} text-3xl drop-shadow-[0_0_10px_rgba(255,255,255,0.4)] relative z-10`}></i>
              </div>
              <div className="text-left">
                <span className={`text-2xl font-black italic tracking-tighter uppercase block leading-none ${isCooldown ? 'text-slate-500' : 'text-white drop-shadow-lg'}`}>
                  {isCooldown ? 'COOLDOWN' : 'WATCH AD & EARN'}
                </span>
                {isCooldown ? (
                  <span className="text-[11px] font-black text-blue-400 uppercase tracking-widest mt-1 block">
                    NEXT IN: {timeLeft}
                  </span>
                ) : (
                  <span className="text-[11px] font-black text-blue-100/80 uppercase tracking-widest mt-1 block">
                    EARN <span className="text-white">+25</span> DIAMONDS
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div 
           onClick={() => onViewChange(View.REDEEM)}
           className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-2xl flex items-center justify-center space-x-3 shadow-lg border border-white/10 border-b-4 border-purple-700 cursor-pointer active:scale-95 transition-all group"
        >
          <i className="fa-solid fa-gem text-white text-xl group-hover:scale-125 transition-transform"></i>
          <span className="text-2xl font-black italic text-white uppercase tracking-tight">GAME COIN</span>
          <i className="fa-solid fa-gem text-white text-xl group-hover:scale-125 transition-transform"></i>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Daily Challenges</h4>
        {tasks.map((task) => (
          <div 
            key={task.id}
            onClick={() => task.view ? onViewChange(task.view) : alert("Coming Soon!")}
            className={`bg-gradient-to-r ${task.gradient} rounded-2xl p-4 flex items-center justify-between cursor-pointer shadow-lg transform active:scale-[0.98] transition-all border border-white/5 border-b-4 border-black/20`}
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <i className={`fa-solid ${task.icon} text-2xl text-white`}></i>
              </div>
              <div className="text-left">
                <h4 className="font-gaming font-bold text-white text-sm leading-tight uppercase tracking-tight">{task.title}</h4>
                <p className="text-[10px] text-white/70 uppercase font-semibold">{task.description}</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest mb-1">
                PLAY
              </div>
              <div className="text-[10px] font-black text-white/90">
                +{task.reward} <i className="fa-solid fa-gem text-[8px] text-blue-300"></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800 text-center">
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest leading-relaxed">
          Disclaimer: This game is intended solely for entertainment purposes. It is not affiliated with or endorsed by Garena Free Fire.
        </p>
      </div>

      <AdBanner />

      <style>{`
        @keyframes subtle-pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 20px 0px rgba(59, 130, 246, 0.3); }
          50% { transform: scale(1.005); box-shadow: 0 0 30px 8px rgba(59, 130, 246, 0.45); }
        }
        @keyframes shimmer-smooth {
          0% { transform: translateX(-200%) skewX(-20deg); }
          100% { transform: translateX(200%) skewX(-20deg); }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .animate-subtle-pulse { animation: subtle-pulse 3s infinite ease-in-out; }
        .animate-shimmer-smooth { animation: shimmer-smooth 4s infinite linear; }
        .animate-ping-slow { animation: ping-slow 2s infinite cubic-bezier(0, 0, 0.2, 1); }
      `}</style>
    </div>
  );
};

export default Dashboard;
