
import React from 'react';
import { AppState, View } from '../types';
import AdBanner from './AdBanner';

interface ProfilePageProps {
  state: AppState;
  onReset: () => void;
  onNavigate: (view: View) => void;
  onToggleSound: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ state, onReset, onNavigate, onToggleSound }) => {
  return (
    <div className="p-4 space-y-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Profile Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 p-1 shadow-lg">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${state.user?.username}`} 
              className="w-full h-full rounded-full bg-slate-950" 
              alt="Avatar"
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-slate-900 shadow-md"></div>
        </div>
        
        <div>
          <h3 className="text-2xl font-gaming font-black text-white uppercase tracking-tighter drop-shadow-sm italic">
            {state.user?.username}
          </h3>
          <p className="text-[10px] text-slate-500 font-bold tracking-[0.2em] uppercase mt-1">
            Soldier ID: {state.user?.uid}
          </p>
        </div>

        <div className="inline-flex items-center space-x-2 bg-blue-500/10 text-blue-400 px-5 py-1.5 rounded-full text-[10px] font-black border border-blue-500/20 uppercase tracking-widest animate-pulse">
          <i className="fa-solid fa-shield-halved"></i>
          <span>Elite Member</span>
        </div>
      </div>

      {/* Balance Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-lg">
        <div className="text-left">
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Total Diamonds</p>
          <div className="flex items-center space-x-2">
             <i className="fa-solid fa-gem text-blue-400 text-lg"></i>
             <span className="text-3xl font-gaming font-bold text-white tracking-tighter">{state.coins}</span>
          </div>
        </div>
        <button 
          onClick={() => onNavigate(View.REDEEM)}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-black tracking-widest px-8 py-3 rounded-2xl transition-all shadow-[0_5px_0_#1e40af] active:translate-y-1 active:shadow-none uppercase italic border border-white/10"
        >
          WITHDRAW
        </button>
      </div>

      {/* Settings Sections */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
           <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Game Settings</h4>
        </div>
        
        <div className="space-y-2">
          {/* Enhanced Sound Toggle */}
          <div className="w-full bg-slate-900/60 border border-slate-800/50 p-4 rounded-2xl flex items-center space-x-4 transition-all hover:bg-slate-900">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${state.soundEnabled ? 'bg-blue-500/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-slate-800 text-slate-600'}`}>
              <i className={`fa-solid ${state.soundEnabled ? 'fa-volume-high' : 'fa-volume-xmark'} text-lg`}></i>
            </div>
            <div className="flex-1 text-left">
              <span className="text-slate-300 font-bold tracking-tight uppercase text-xs block">Sound Effects</span>
              <span className={`text-[9px] font-bold uppercase transition-colors ${state.soundEnabled ? 'text-blue-400' : 'text-slate-600'}`}>
                {state.soundEnabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <button 
              onClick={onToggleSound}
              className={`w-14 h-7 rounded-full relative transition-all duration-300 shadow-inner overflow-hidden ${state.soundEnabled ? 'bg-blue-600' : 'bg-slate-800 border border-slate-700'}`}
            >
              {state.soundEnabled && <div className="absolute inset-0 bg-blue-400/20 animate-pulse"></div>}
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all duration-300 shadow-lg ${state.soundEnabled ? 'left-8' : 'left-1'}`}></div>
            </button>
          </div>
          
          <MenuItem icon="fa-clock-rotate-left" label="Reward History" onClick={() => onNavigate(View.HISTORY)} />
        </div>

        <div className="flex items-center justify-between px-2 mt-6">
           <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Account Management</h4>
        </div>

        <div className="space-y-2">
          <MenuItem icon="fa-user-pen" label="Edit Profile Info" />
          <MenuItem icon="fa-id-card-clip" label="Change Player UID" onClick={onReset} />
          <MenuItem icon="fa-life-ring" label="Help & Support Center" onClick={() => onNavigate(View.SUPPORT)} />
          <MenuItem icon="fa-power-off" label="Log Out & Clear Cache" color="text-red-500" onClick={onReset} />
        </div>
      </div>

      <AdBanner />

      <div className="pt-8 opacity-40 text-[9px] text-center uppercase tracking-[0.4em] font-black text-slate-500 pb-4">
        Diamondly v1.0.42 • Production
      </div>
    </div>
  );
};

const MenuItem: React.FC<{ icon: string; label: string; color?: string; onClick?: () => void }> = ({ icon, label, color = "text-blue-500", onClick }) => (
  <button 
    onClick={onClick}
    className="w-full bg-slate-900/40 hover:bg-slate-900 border border-slate-800/50 p-4 rounded-2xl flex items-center space-x-4 transition-all group active:scale-[0.98]"
  >
    <div className={`w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center transition-colors group-hover:bg-slate-800`}>
      <i className={`fa-solid ${icon} ${color} text-lg`}></i>
    </div>
    <span className="text-slate-300 font-bold tracking-tight flex-1 text-left uppercase text-xs">{label}</span>
    <i className="fa-solid fa-angle-right text-slate-700 text-xs transition-transform group-hover:translate-x-1"></i>
  </button>
);

export default ProfilePage;
