
import React, { useState, useEffect, useCallback } from 'react';
import { View, UserProfile, AppState, Transaction } from './types.ts';
import LoadingScreen from './components/LoadingScreen.tsx';
import LoginPage from './components/LoginPage.tsx';
import Dashboard from './components/Dashboard.tsx';
import RedeemPage from './components/RedeemPage.tsx';
import ProfilePage from './components/ProfilePage.tsx';
import HistoryPage from './components/HistoryPage.tsx';
import SupportPage from './components/SupportPage.tsx';
import SpinWheel from './components/SpinWheel.tsx';
import ScratchCard from './components/ScratchCard.tsx';
import FlipCard from './components/FlipCard.tsx';
import QuizGame from './components/QuizGame.tsx';
import Navbar from './components/Navbar.tsx';
import BottomNav from './components/BottomNav.tsx';
import AdInterstitial from './components/AdInterstitial.tsx';
import CoinAnimation from './components/CoinAnimation.tsx';

const SOUNDS = {
  CLICK: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  WIN: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
  COIN: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
  DAILY: 'https://assets.mixkit.co/active_storage/sfx/2014/2014-preview.mp3',
  LOSE: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LOADING);
  const [isShowingAd, setIsShowingAd] = useState(false);
  const [pendingReward, setPendingReward] = useState<{ amount: number; action: string } | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('diamondly_state');
    const initialState = saved ? JSON.parse(saved) : {
      user: null,
      coins: 100,
      lastDailyCheckIn: null,
      checkInStreak: 0,
      spinsLeft: 99,
      scratchesLeft: 99,
      flipsLeft: 3,
      lastFlipTimestamp: null,
      lastAdWatchTimestamp: null,
      history: [],
      soundEnabled: true
    };
    return initialState;
  });

  const playSound = useCallback((url: string) => {
    if (state.soundEnabled) {
      const audio = new Audio(url);
      audio.volume = 0.5;
      audio.play().catch(e => console.debug("Sound blocked"));
    }
  }, [state.soundEnabled]);

  useEffect(() => {
    localStorage.setItem('diamondly_state', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!state.user) {
        setCurrentView(View.LOGIN);
      } else {
        setCurrentView(View.HOME);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [state.user]);

  const recordTransaction = (amount: number, action: string) => {
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: amount >= 0 ? 'EARN' : 'SPEND',
      action,
      amount: Math.abs(amount),
      date: new Date().toLocaleString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
    return newTransaction;
  };

  const addCoins = (amount: number, action: string, requiresAd: boolean = false) => {
    playSound(SOUNDS.CLICK);
    if (requiresAd) {
      setPendingReward({ amount, action });
      setIsShowingAd(true);
    } else {
      const trans = recordTransaction(amount, action);
      setState(prev => ({ 
        ...prev, 
        coins: prev.coins + amount,
        history: [trans, ...prev.history].slice(0, 50)
      }));
      if (amount > 0) {
        playSound(SOUNDS.COIN);
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 3000);
      }
    }
  };

  const handleAdFinished = () => {
    setIsShowingAd(false);
    if (pendingReward) {
      const { amount, action } = pendingReward;
      const trans = recordTransaction(amount, action);
      setState(prev => ({ 
        ...prev, 
        coins: prev.coins + amount,
        history: [trans, ...prev.history].slice(0, 50)
      }));
      setPendingReward(null);
      playSound(SOUNDS.WIN);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
    }
  };

  const handleLogin = (user: UserProfile) => {
    playSound(SOUNDS.DAILY);
    setState(prev => ({ ...prev, user }));
    setCurrentView(View.HOME);
  };

  const handleWatchAdReward = () => {
    const amount = 25;
    const action = "Watched Ad";
    const trans = recordTransaction(amount, action);
    setState(prev => ({ 
      ...prev, 
      coins: prev.coins + amount,
      lastAdWatchTimestamp: Date.now(),
      history: [trans, ...prev.history].slice(0, 50)
    }));
    playSound(SOUNDS.WIN);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const handleDailyCheckIn = () => {
    const now = new Date();
    const today = now.toDateString();
    
    if (state.lastDailyCheckIn === today) {
      alert("You have already checked in today!");
      return;
    }

    let newStreak = 1;
    if (state.lastDailyCheckIn) {
      const lastDate = new Date(state.lastDailyCheckIn);
      const d1 = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());
      const d2 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const diffDays = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
      newStreak = (diffDays === 1) ? (state.checkInStreak % 7) + 1 : 1;
    }

    const rewards = [50, 75, 100, 125, 150, 200, 500];
    const rewardAmount = rewards[newStreak - 1];
    const trans = recordTransaction(rewardAmount, `Daily Check-In (Day ${newStreak})`);
    
    setState(prev => ({ 
      ...prev, 
      coins: prev.coins + rewardAmount,
      lastDailyCheckIn: today,
      checkInStreak: newStreak,
      history: [trans, ...prev.history].slice(0, 50)
    }));
    
    playSound(SOUNDS.DAILY);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const handleRedeem = (cost: number, label: string) => {
    if (state.coins < cost) {
      alert(`Insufficient balance! Play more to earn coins.`);
      return;
    }
    const trans = recordTransaction(-cost, `Redeemed: ${label}`);
    setState(prev => ({
      ...prev,
      coins: prev.coins - cost,
      history: [trans, ...prev.history].slice(0, 50)
    }));
    playSound(SOUNDS.CLICK);
    alert(`Success! Your redemption request for ${label} is pending.`);
  };

  const resetUser = () => {
    playSound(SOUNDS.LOSE);
    setState({
      user: null,
      coins: 100,
      lastDailyCheckIn: null,
      checkInStreak: 0,
      spinsLeft: 99,
      scratchesLeft: 99,
      flipsLeft: 3,
      lastFlipTimestamp: null,
      lastAdWatchTimestamp: null,
      history: [],
      soundEnabled: state.soundEnabled
    });
    setCurrentView(View.LOGIN);
  };

  const toggleSound = () => {
    setState(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }));
    playSound(SOUNDS.CLICK);
  };

  const navigateTo = (view: View) => {
    playSound(SOUNDS.CLICK);
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case View.LOADING: return <LoadingScreen />;
      case View.LOGIN: return <LoginPage onLogin={handleLogin} />;
      case View.HOME: return <Dashboard state={state} onViewChange={navigateTo} onWatchAd={handleWatchAdReward} onDailyCheckIn={handleDailyCheckIn} />;
      case View.REDEEM: return <RedeemPage state={state} onRedeem={handleRedeem} />;
      case View.PROFILE: return <ProfilePage state={state} onReset={resetUser} onNavigate={navigateTo} onToggleSound={toggleSound} />;
      case View.HISTORY: return <HistoryPage state={state} onBack={() => navigateTo(View.PROFILE)} />;
      case View.SUPPORT: return <SupportPage onBack={() => navigateTo(View.PROFILE)} />;
      case View.SPIN: return <SpinWheel state={state} setState={setState} onBack={() => navigateTo(View.HOME)} onAddCoins={(amt, act) => addCoins(amt, act, true)} playSound={playSound} />;
      case View.SCRATCH: return <ScratchCard state={state} setState={setState} onBack={() => navigateTo(View.HOME)} onAddCoins={(amt, act) => addCoins(amt, act, true)} playSound={playSound} />;
      case View.FLIP: return <FlipCard state={state} setState={setState} onBack={() => navigateTo(View.HOME)} onAddCoins={(amt, act) => addCoins(amt, act, true)} playSound={playSound} />;
      case View.QUIZ: return <QuizGame state={state} onBack={() => navigateTo(View.HOME)} onAddCoins={(amt, act) => addCoins(amt, act, true)} playSound={playSound} />;
      default: return <Dashboard state={state} onViewChange={navigateTo} onWatchAd={handleWatchAdReward} onDailyCheckIn={handleDailyCheckIn} />;
    }
  };

  const showNav = currentView !== View.LOADING && currentView !== View.LOGIN;

  return (
    <div className="w-full min-h-screen flex justify-center items-start md:items-center bg-transparent">
      <div className="w-full max-w-[480px] h-screen md:h-[92vh] md:max-h-[900px] flex flex-col relative bg-slate-950 md:shadow-[0_0_80px_rgba(0,0,0,0.8)] md:border-[6px] md:border-slate-800 md:rounded-[3rem] overflow-hidden">
        
        {showNav && (
          <Navbar 
            state={state} 
            onMenuClick={() => navigateTo(View.PROFILE)} 
            onGiftClick={() => navigateTo(View.REDEEM)} 
          />
        )}
        
        <main className={`flex-1 overflow-y-auto pb-24 ${showNav ? 'pt-2' : ''}`}>
          {renderView()}
        </main>

        {showNav && (
          <BottomNav currentView={currentView} onViewChange={navigateTo} />
        )}

        {isShowingAd && <AdInterstitial onClose={handleAdFinished} />}
        {showSuccessToast && <CoinAnimation />}

        {showSuccessToast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[10001] bg-green-500 text-white px-6 py-3 rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.5)] flex items-center space-x-3 border-2 border-white/20 animate-in slide-in-from-top duration-300">
             <i className="fa-solid fa-circle-check text-xl"></i>
             <div className="flex flex-col">
                <span className="font-gaming font-bold text-xs leading-none uppercase tracking-tighter">Reward Claimed</span>
                <span className="text-[10px] font-bold opacity-80 uppercase">Coins added to your account</span>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
