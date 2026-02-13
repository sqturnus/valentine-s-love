
import React, { useState, useCallback } from 'react';

const FinalConfession: React.FC = () => {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ top: 'auto', left: 'auto' });
  const [noCount, setNoCount] = useState(0);

  const moveButton = useCallback(() => {
    // Make it move to a random position within the viewport bounds
    const randomTop = Math.floor(Math.random() * 70) + 15;
    const randomLeft = Math.floor(Math.random() * 70) + 15;
    setNoPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
    setNoCount(prev => prev + 1);
  }, []);

  if (accepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center animate-in fade-in zoom-in duration-1000">
        <div className="relative mb-12">
           <i className="fa-solid fa-heart text-pink-500 text-[120px] animate-pulse"></i>
           <div className="absolute inset-0 flex items-center justify-center">
             <i className="fa-solid fa-user-check text-white text-4xl"></i>
           </div>
        </div>
        <h1 className="text-6xl md:text-8xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-pink-600 to-red-600">
          WE'RE LOCKED IN! ❤️
        </h1>
        <p className="text-2xl text-pink-200/80 max-w-2xl leading-relaxed font-medium">
          Makasih udah jadi "main character" paling berharga di hidup aku, Sayang. Dari bug di map sampe chat tiap malem, every second with you is premium.
        </p>
        <div className="mt-12 bg-white/5 border border-white/10 p-10 rounded-[40px] backdrop-blur-3xl max-w-xl shadow-2xl relative overflow-hidden group">
           <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl group-hover:bg-pink-500/20 transition-all"></div>
           <p className="text-pink-400 font-bold uppercase tracking-[0.3em] text-xs mb-6">Manifesting Our Meeting</p>
           <p className="text-xl italic text-gray-200 leading-relaxed">
             "Aku tau layar dan jarak ini masih jadi pembatas, tapi aku janji, aku lagi usahain sekuat tenaga biar kita bisa beneran ketemu in real life secepatnya. Tungguin aku ya, My Love."
           </p>
        </div>
        <div className="mt-12 flex gap-6">
           <span className="bg-pink-500/10 text-pink-300 px-6 py-2 rounded-full text-sm font-bold border border-pink-500/20">#RoadToIRL</span>
           <span className="bg-pink-500/10 text-pink-300 px-6 py-2 rounded-full text-sm font-bold border border-pink-500/20">#Endgame</span>
        </div>
        <p className="mt-20 text-gray-700 text-xs font-mono uppercase tracking-widest">Happy Valentine, My Girl. Forever synced.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center overflow-hidden bg-[#050505]">
      <div className="mb-12">
         <div className="w-20 h-20 bg-pink-500/20 rounded-full flex items-center justify-center animate-bounce">
            <i className="fa-solid fa-crown text-pink-500 text-4xl"></i>
         </div>
      </div>
      
      <h2 className="text-2xl md:text-4xl font-bold mb-8 text-white/90 px-4 leading-snug max-w-3xl">
        "Dari ribuan game dan map yang pernah kita mainin, game favorit aku cuma satu, yaitu game yang ada kamu di dalamnya."
      </h2>
      
      <h1 className="text-5xl md:text-8xl font-black mb-20 text-white drop-shadow-[0_0_30px_rgba(236,72,153,0.3)]">
        Be My Valentine, <span className="text-pink-500">Bibuy?</span>
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative w-full h-[150px]">
        <button 
          onClick={() => setAccepted(true)}
          className="bg-white text-black font-black text-3xl px-16 py-6 rounded-full shadow-[0_20px_40px_rgba(255,255,255,0.15)] transform hover:scale-110 active:scale-95 transition-all z-20 group"
        >
          YES, ALWAYS! ❤️
        </button>

        <button 
          onMouseEnter={moveButton}
          onClick={moveButton}
          style={{ 
            position: noCount > 0 ? 'fixed' : 'relative',
            top: noPosition.top,
            left: noPosition.left,
            zIndex: 10,
            transition: 'all 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
          className="bg-white/5 hover:bg-red-500/10 text-white/20 border border-white/5 font-bold text-xl px-12 py-5 rounded-full backdrop-blur-md"
        >
          {noCount > 15 ? 'Kenapa masih nyoba?' : noCount > 8 ? 'Gak bisa, Ceng' : noCount > 3 ? 'Yakin?' : 'No Way'}
        </button>
      </div>
      
      {noCount > 10 && (
        <p className="mt-16 text-pink-500/40 animate-pulse font-mono text-xs uppercase tracking-[0.5em]">
          SYSTEM OVERRIDE: BUTTON UNREACHABLE
        </p>
      )}
    </div>
  );
};

export default FinalConfession;
