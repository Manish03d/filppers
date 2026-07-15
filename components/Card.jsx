'use client';

import React from 'react';

// Soft pastel styling matching each card number (1 to 18)
const valueStyleMap = {
  1: 'bg-rose-100/90 text-rose-600 border-rose-200/60 shadow-rose-100/20',
  2: 'bg-sky-100/90 text-sky-600 border-sky-200/60 shadow-sky-100/20',
  3: 'bg-emerald-100/90 text-emerald-600 border-emerald-200/60 shadow-emerald-100/20',
  4: 'bg-violet-100/90 text-violet-600 border-violet-200/60 shadow-violet-100/20',
  5: 'bg-amber-100/90 text-amber-600 border-amber-200/60 shadow-amber-100/20',
  6: 'bg-teal-100/90 text-teal-600 border-teal-200/60 shadow-teal-100/20',
  7: 'bg-fuchsia-100/90 text-fuchsia-600 border-fuchsia-200/60 shadow-fuchsia-100/20',
  8: 'bg-orange-100/90 text-orange-600 border-orange-200/60 shadow-orange-100/20',
  9: 'bg-indigo-100/90 text-indigo-600 border-indigo-200/60 shadow-indigo-100/20',
  10: 'bg-cyan-100/90 text-cyan-600 border-cyan-200/60 shadow-cyan-100/20',
  11: 'bg-pink-100/90 text-pink-600 border-pink-200/60 shadow-pink-100/20',
  12: 'bg-lime-100/90 text-lime-600 border-lime-200/60 shadow-lime-100/20',
  13: 'bg-yellow-100/90 text-yellow-600 border-yellow-200/60 shadow-yellow-100/20',
  14: 'bg-purple-100/90 text-purple-600 border-purple-200/60 shadow-purple-100/20',
  15: 'bg-rose-200/90 text-rose-700 border-rose-300/60 shadow-rose-200/20',
  16: 'bg-sky-200/90 text-sky-700 border-sky-300/60 shadow-sky-200/20',
  17: 'bg-emerald-200/90 text-emerald-700 border-emerald-300/60 shadow-emerald-200/20',
  18: 'bg-violet-200/90 text-violet-700 border-violet-300/60 shadow-violet-200/20',
};

export default function Card({ card, onClick }) {
  const { value, isFlipped, isMatched } = card;

  // Decide classes for the flipped/matched state
  const isRevealed = isFlipped || isMatched;
  const valueStyle = valueStyleMap[value] || 'bg-white text-gray-700 border-gray-200';

  return (
    <div 
      className="card-container w-full aspect-square cursor-pointer"
      onClick={() => onClick(card.id)}
    >
      <div className={`card-inner h-full w-full ${isRevealed ? 'is-flipped' : ''}`}>
        
        {/* CARD BACK (Face Down) */}
        <div className="card-face card-back glass-card flex items-center justify-center border-2 border-white/40 shadow-inner group hover:scale-[1.03] transition-all duration-300 relative overflow-hidden">
          {/* Decorative Glossy Swirl */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/30 transform -skew-y-12 scale-150 transition-transform duration-500 group-hover:translate-x-4"></div>
          
          <span className="text-xl md:text-2xl font-bold text-gray-500/60 group-hover:text-pink-500/50 group-hover:scale-110 transition-all duration-300 select-none">
            ?
          </span>
        </div>

        {/* CARD FRONT (Face Up / Matched) */}
        <div className={`card-face card-front flex flex-col items-center justify-center border-2 font-extrabold text-2xl md:text-3xl shadow-lg relative overflow-hidden ${valueStyle} ${isMatched ? 'opacity-85 ring-4 ring-emerald-300/50 scale-[0.98]' : ''}`}>
          
          {/* Value display */}
          <span className="select-none z-10">{value}</span>

          {/* Matched Overlay Indicator */}
          {isMatched && (
            <div className="absolute bottom-1 right-2 z-20">
              <svg className="w-5 h-5 text-emerald-500 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
