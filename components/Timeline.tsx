
import React from 'react';
import { TIMELINE_DATA } from '../constants';

interface TimelineProps {
  onNext: () => void;
}

const Timeline: React.FC<TimelineProps> = ({ onNext }) => {
  return (
    <div className="min-h-screen py-20 px-4 flex flex-col items-center">
      <h2 className="text-4xl md:text-6xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 text-center">
        The Archive of Us
      </h2>
      <p className="text-gray-400 mb-16 text-center max-w-md">Dari bug sampai jadi kita hari ini. This is our story, Bibuy.</p>

      <div className="relative w-full max-w-4xl">
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-pink-500/50 to-purple-500/50" />

        <div className="space-y-20">
          {TIMELINE_DATA.map((event, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-5/12 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl hover:scale-[1.02] transition-transform duration-300 group">
                <span className="text-pink-400 font-bold tracking-widest text-xs mb-2 block uppercase">{event.date}</span>
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-3 text-white">
                  <i className={`fa-solid ${event.icon} text-pink-500`}></i>
                  {event.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm">{event.description}</p>
              </div>

              <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#0a0a0a] border-2 border-pink-500 rounded-full z-10 items-center justify-center">
                 <div className="w-2 h-2 bg-pink-500 rounded-full group-hover:animate-ping" />
              </div>

              <div className="hidden md:block w-5/12" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 text-center">
        <p className="text-pink-300 mb-8 max-w-lg mx-auto italic font-medium">
          "Semua ini baru permulaan, Sayang. Masih banyak cerita dan perjalanan yang mau aku tulis bareng kamu."
        </p>
        <button 
          onClick={onNext}
          className="bg-white text-black hover:bg-pink-50 px-12 py-4 rounded-full font-black text-lg shadow-xl transform hover:scale-105 transition-all"
        >
          Seberapa Inget Kamu? 🧐
        </button>
      </div>
    </div>
  );
};

export default Timeline;
