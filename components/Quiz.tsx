
import React, { useState } from 'react';
import { QUIZ_DATA } from '../constants';

interface QuizProps {
  onComplete: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState<null | boolean>(null);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (index: number) => {
    const isCorrect = index === QUIZ_DATA[currentStep].correctIndex;
    if (isCorrect) setScore(prev => prev + 1);
    
    setShowFeedback(isCorrect);
    
    setTimeout(() => {
      if (currentStep < QUIZ_DATA.length - 1) {
        setCurrentStep(prev => prev + 1);
        setShowFeedback(null);
      } else {
        setFinished(true);
      }
    }, 1200);
  };

  if (finished) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white/5 backdrop-blur-3xl p-12 rounded-[50px] border border-white/10 text-center max-w-md w-full animate-in zoom-in duration-700 shadow-2xl">
          <div className="text-7xl mb-8 animate-bounce">👑</div>
          <h2 className="text-3xl font-black mb-4">Quiz Finished!</h2>
          <p className="text-2xl text-pink-400 font-bold mb-4">Score: {score}/{QUIZ_DATA.length}</p>
          <p className="text-gray-400 mb-10 leading-relaxed">
            {score === QUIZ_DATA.length 
              ? "Kamu beneran dengerin semua cerita kita. Kamu emang beda, Bibuy!" 
              : "Lumayan lah, tapi nanti kita call lagi biar kamu makin 'locked in' ya! 😉"}
          </p>
          <button 
            onClick={onComplete}
            className="w-full bg-white text-black py-5 rounded-2xl font-black hover:bg-pink-50 transition-all shadow-xl tracking-widest"
          >
            UNLOCK SURPRISE 🔓
          </button>
        </div>
      </div>
    );
  }

  const current = QUIZ_DATA[currentStep];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <div className="mb-10 flex justify-between items-end px-2">
          <div>
            <span className="text-pink-500 font-mono text-xs tracking-widest uppercase">Memory Protocol {currentStep + 1}/{QUIZ_DATA.length}</span>
            <h2 className="text-3xl font-black mt-2 text-white">The Memory Test</h2>
          </div>
          <div className="text-right">
            <span className="text-gray-500 font-bold">Accuracy: {score}</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          {showFeedback !== null && (
            <div className={`absolute inset-0 z-10 flex items-center justify-center backdrop-blur-md transition-all duration-300 ${showFeedback ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
              <div className="text-center animate-in zoom-in duration-300">
                <i className={`fa-solid ${showFeedback ? 'fa-check text-green-500' : 'fa-xmark text-red-500'} text-8xl mb-6`}></i>
                <p className="text-3xl font-black mb-2">{showFeedback ? 'CORRECT!' : 'WRONG...'}</p>
                <p className="text-white/60 italic font-medium">{current.funFact}</p>
              </div>
            </div>
          )}

          <div className="p-10">
            <h3 className="text-2xl mb-12 leading-relaxed font-bold text-white/90">"{current.question}"</h3>
            <div className="grid grid-cols-1 gap-5">
              {current.options.map((option, i) => (
                <button
                  key={i}
                  disabled={showFeedback !== null}
                  onClick={() => handleAnswer(i)}
                  className="w-full text-left p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 group flex justify-between items-center"
                >
                  <span className="font-bold">{option}</span>
                  <i className="fa-solid fa-arrow-right opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0"></i>
                </button>
              ))}
            </div>
          </div>

          <div className="h-1.5 w-full bg-white/5">
            <div 
              className="h-full bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all duration-700 ease-out" 
              style={{ width: `${((currentStep + 1) / QUIZ_DATA.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
