
import React from 'react';
import { AppState } from '../types';

interface DailyCalendarProps {
  state: AppState;
  onCheckIn: () => void;
}

const DailyCalendar: React.FC<DailyCalendarProps> = ({ state, onCheckIn }) => {
  const rewards = [50, 75, 100, 125, 150, 200, 500];
  const today = new Date().toDateString();
  const isCheckedInToday = state.lastDailyCheckIn === today;
  
  // Current active day in the 7-day cycle
  // If checked in, it's the current streak. If not, it's the next day (up to 7).
  const currentDayIndex = isCheckedInToday ? (state.checkInStreak - 1) % 7 : (state.checkInStreak % 7);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between px-1">
        <h4 className="text-xs font-gaming font-bold text-white uppercase tracking-widest">Daily Rewards</h4>
        <div className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">
          {isCheckedInToday ? 'Checked in today' : `Day ${currentDayIndex + 1} Pending`}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {rewards.map((amt, idx) => {
          const isDone = idx < (isCheckedInToday ? state.checkInStreak : state.checkInStreak % 7);
          const isCurrent = idx === currentDayIndex && !isCheckedInToday;
          const isTodayDone = idx === currentDayIndex && isCheckedInToday;

          return (
            <div 
              key={idx}
              className={`
                relative flex flex-col items-center justify-center p-2 rounded-2xl border transition-all duration-300
                ${isDone || isTodayDone ? 'bg-blue-600/20 border-blue-500/50' : isCurrent ? 'bg-slate-800 border-amber-500 animate-pulse' : 'bg-slate-800/40 border-slate-700'}
                ${idx === 6 ? 'col-span-2' : ''}
              `}
            >
              <span className={`text-[8px] font-black uppercase tracking-tight mb-1 ${isDone || isTodayDone ? 'text-blue-400' : isCurrent ? 'text-amber-400' : 'text-slate-500'}`}>
                Day {idx + 1}
              </span>
              
              <div className="flex items-center space-x-1">
                <i className={`fa-solid ${idx === 6 ? 'fa-gift' : 'fa-gem'} ${isDone || isTodayDone ? 'text-blue-400' : isCurrent ? 'text-amber-400' : 'text-slate-600'} text-xs`}></i>
                <span className={`text-[10px] font-gaming font-black ${isDone || isTodayDone ? 'text-white' : isCurrent ? 'text-white' : 'text-slate-400'}`}>
                  {amt}
                </span>
              </div>

              {(isDone || isTodayDone) && (
                <div className="absolute -top-1 -right-1 bg-green-500 w-4 h-4 rounded-full flex items-center justify-center border-2 border-slate-900 animate-in zoom-in">
                  <i className="fa-solid fa-check text-white text-[8px]"></i>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        disabled={isCheckedInToday}
        onClick={onCheckIn}
        className={`
          w-full py-3 rounded-2xl font-gaming font-bold text-sm uppercase tracking-wider transition-all transform active:scale-95
          ${isCheckedInToday 
            ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700' 
            : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-900/40 border-b-4 border-amber-700'}
        `}
      >
        {isCheckedInToday ? 'COME BACK TOMORROW' : 'CLAIM TODAY\'S REWARD'}
      </button>
    </div>
  );
};

export default DailyCalendar;
