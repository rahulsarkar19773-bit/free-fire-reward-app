
import React from 'react';
import { AppState } from '../types';

interface HistoryPageProps {
  state: AppState;
  onBack: () => void;
}

const HistoryPage: React.FC<HistoryPageProps> = ({ state, onBack }) => {
  return (
    <div className="p-4 flex flex-col min-h-full">
      <div className="flex items-center space-x-4 mb-6">
        <button onClick={onBack} className="text-slate-400 text-xl p-2 hover:text-white transition-colors">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-2xl font-gaming font-bold text-white uppercase tracking-tighter">Activity History</h2>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden flex-1">
        {state.history.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-500 space-y-4">
            <i className="fa-solid fa-receipt text-5xl opacity-20"></i>
            <p className="text-xs font-bold uppercase tracking-widest">No activity found yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/50">
            {state.history.map((trans) => (
              <div key={trans.id} className="p-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    trans.type === 'EARN' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                  }`}>
                    <i className={`fa-solid ${trans.type === 'EARN' ? 'fa-plus' : 'fa-minus'} text-xs`}></i>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white uppercase tracking-tight">{trans.action}</span>
                    <span className="text-[10px] text-slate-500 font-medium uppercase">{trans.date}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <span className={`font-gaming font-bold text-sm ${
                    trans.type === 'EARN' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {trans.type === 'EARN' ? '+' : '-'}{trans.amount}
                  </span>
                  <i className="fa-solid fa-gem text-blue-400 text-[10px]"></i>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 text-center text-[9px] text-slate-600 font-bold uppercase tracking-widest">
        Showing last 50 transactions
      </div>
    </div>
  );
};

export default HistoryPage;
