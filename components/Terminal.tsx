
import React, { useState, useEffect } from 'react';

interface TerminalProps {
  onComplete: () => void;
}

const Terminal: React.FC<TerminalProps> = ({ onComplete }) => {
  const [lines, setLines] = useState<string[]>([]);
  const fullText = [
    'System: Booting Love_OS v2026...',
    'Analyzing relationship aura...',
    'Pinging "Bibuy" at virtual coordinates...',
    'Decrypting memory: bug_map_encounter.dat...',
    'Status: Successfully "Riding the Wave"...',
    'Detected: The Prettiest Soulmate.',
    'Connection Strength: Virtual but UNBREAKABLE.',
    'Manifesting IRL_Encounter.exe...',
    'Accessing THE_VAULT_OF_US...',
    'Ready to relive the lore, My Love? [Y/N]'
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < fullText.length) {
        setLines(prev => [...prev, fullText[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#0a0a0a] border border-pink-500/20 rounded-2xl p-8 font-mono text-pink-400 shadow-[0_0_50px_rgba(236,72,153,0.1)]">
        <div className="flex space-x-2 mb-6">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        </div>
        <div className="space-y-2 text-sm md:text-base leading-relaxed">
          {lines.map((line, i) => (
            <div key={i} className="animate-in fade-in slide-in-from-left-2 duration-300">
              <span className="text-gray-600 mr-2">➜</span>
              <span className="text-pink-300/80">system@us:</span> {line}
            </div>
          ))}
          {lines.length === fullText.length && (
            <div className="mt-12 animate-pulse text-center">
              <button 
                onClick={onComplete}
                className="bg-white text-black px-10 py-3 rounded-full hover:bg-pink-50 transition-all font-bold tracking-widest shadow-lg"
              >
                ENTER THE LORE
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Terminal;
