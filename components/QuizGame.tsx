
import React, { useState } from 'react';
import { AppState } from '../types';

interface QuizGameProps {
  state: AppState;
  onBack: () => void;
  onAddCoins: (amount: number, action: string) => void;
  playSound: (url: string) => void;
}

const QuizGame: React.FC<QuizGameProps> = ({ state, onBack, onAddCoins, playSound }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      q: "Which character in Free Fire has the 'Drop the Beat' ability?",
      options: ["Chrono", "Alok", "K", "Skyler"],
      correct: 1
    },
    {
      q: "Which map is the most classic in Free Fire?",
      options: ["Purgatory", "Kalahari", "Bermuda", "Alpine"],
      correct: 2
    },
    {
      q: "What is the maximum number of players in a standard Battle Royale match?",
      options: ["48", "50", "52", "60"],
      correct: 1
    }
  ];

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    const correct = index === questions[currentQuestion].correct;
    setIsCorrect(correct);
    
    if (correct) {
      playSound('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3');
    } else {
      playSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
    }

    setTimeout(() => {
      if (correct) {
        setShowResult(true);
      } else {
        alert("Wrong answer! Try again.");
        setSelectedOption(null);
        setIsCorrect(null);
      }
    }, 1000);
  };

  const handleClaim = () => {
    onAddCoins(15, "Completed Quiz");
    setShowResult(false);
    setSelectedOption(null);
    setIsCorrect(null);
    setCurrentQuestion((prev) => (prev + 1) % questions.length);
  };

  return (
    <div className="p-6 flex flex-col min-h-full bg-slate-950">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="text-slate-400 text-xl p-2">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-xl font-gaming font-bold text-white uppercase italic tracking-tight">Quiz Master</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
        
        <div className="flex items-center justify-between mb-6">
           <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Question {currentQuestion + 1}/3</span>
           <div className="flex items-center space-x-1 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
              <i className="fa-solid fa-gem text-blue-400 text-[10px]"></i>
              <span className="text-white font-bold text-[10px]">15</span>
           </div>
        </div>

        <h3 className="text-lg font-bold text-white leading-snug mb-8">
          {questions[currentQuestion].q}
        </h3>

        <div className="space-y-3">
          {questions[currentQuestion].options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isAnswerCorrect = isCorrect !== null && idx === questions[currentQuestion].correct;
            const isAnswerWrong = isCorrect === false && isSelected;

            return (
              <button
                key={idx}
                disabled={selectedOption !== null}
                onClick={() => handleOptionClick(idx)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all font-bold text-sm ${
                  isAnswerCorrect 
                    ? 'bg-green-500/10 border-green-500 text-green-500' 
                    : isAnswerWrong
                    ? 'bg-red-500/10 border-red-500 text-red-500'
                    : isSelected
                    ? 'bg-blue-500/10 border-blue-500 text-blue-500'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{opt}</span>
                  {isAnswerCorrect && <i className="fa-solid fa-circle-check"></i>}
                  {isAnswerWrong && <i className="fa-solid fa-circle-xmark"></i>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-auto pt-8 text-center">
        <p className="text-[10px] text-slate-600 uppercase font-black tracking-widest leading-relaxed">
          Knowledge is power. Correct answers grant you diamonds.
        </p>
      </div>

      {showResult && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="bg-white rounded-[40px] p-10 w-full max-w-xs text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-300">
             <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                   <i className="fa-solid fa-brain text-green-500 text-4xl"></i>
                </div>
                <h3 className="text-3xl font-gaming font-black text-slate-950 mb-1 uppercase tracking-tighter">EXCELLENT!</h3>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">You answered correctly</p>
             </div>

             <button 
              onClick={handleClaim}
              className="w-full bg-[#06b6d4] hover:bg-[#0891b2] text-white rounded-3xl py-5 px-4 flex items-center justify-between shadow-xl transform active:scale-95 transition-all overflow-hidden border-b-4 border-cyan-800"
             >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mr-3">
                    <i className="fa-solid fa-gem text-white"></i>
                  </div>
                  <span className="font-black text-2xl italic tracking-tighter uppercase">CLAIM 15</span>
                </div>
                <div className="bg-white/20 px-2 py-1 rounded-lg text-[10px] font-black flex items-center space-x-1 uppercase tracking-tighter">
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

export default QuizGame;
