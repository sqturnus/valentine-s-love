
import React, { useState, useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Terminal from './components/Terminal';
import Timeline from './components/Timeline';
import Quiz from './components/Quiz';
import FinalConfession from './components/FinalConfession';
import { AppStage } from './types';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.TERMINAL);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial loading delay for dramatic effect
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-pink-500 font-mono tracking-widest uppercase">Loading Romance...</p>
      </div>
    );
  }

  const renderStage = () => {
    switch (stage) {
      case AppStage.TERMINAL:
        return <Terminal onComplete={() => setStage(AppStage.TIMELINE)} />;
      case AppStage.TIMELINE:
        return <Timeline onNext={() => setStage(AppStage.QUIZ)} />;
      case AppStage.QUIZ:
        return <Quiz onComplete={() => setStage(AppStage.FINAL)} />;
      case AppStage.FINAL:
        return <FinalConfession />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-pink-500 selection:text-white">
      <FloatingHearts />
      <main className="relative z-10">
        {renderStage()}
      </main>
      
      {/* Navigation Indicators (Visible only after Terminal) */}
      {stage !== AppStage.TERMINAL && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-50">
          {Object.values(AppStage).map((s) => (
            <div 
              key={s} 
              className={`h-1.5 rounded-full transition-all duration-500 ${stage === s ? 'w-8 bg-pink-500' : 'w-2 bg-white/20'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
