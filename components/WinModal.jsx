'use client';

import React, { useEffect, useState } from 'react';

const CONFETTI_COLORS = [
  '#FFADAD', '#FFD6A5', '#FDFFB6', '#CAFFBF', 
  '#9BF6FF', '#A0C4FF', '#BDB2FF', '#FFC6FF'
];

// Helper to format seconds
const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m ${seconds}s`;
};

export default function WinModal({ isOpen, moves, elapsedTime, onPlayAgain }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (isOpen) {
      // Generate random configuration for 40 confetti particles
      const newParticles = Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 3}s`,
        duration: `${2.5 + Math.random() * 2}s`,
        size: `${6 + Math.random() * 8}px`,
        shape: Math.random() > 0.5 ? 'rounded-full' : 'rounded-sm',
      }));
      setParticles(newParticles);
    } else {
      setParticles([]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Darkened blur background */}
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-md transition-opacity duration-300"></div>

      {/* Floating Confetti Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className={`confetti-particle ${p.shape}`}
            style={{
              backgroundColor: p.color,
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      {/* Modal Container */}
      <div className="relative glass-panel rounded-3xl max-w-md w-full p-8 text-center shadow-2xl border border-white/50 transform scale-100 transition-all duration-300 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Playful Header Icon */}
        <div className="mx-auto w-20 h-20 bg-gradient-to-tr from-pink-300 to-indigo-300 rounded-full flex items-center justify-center shadow-lg mb-6 animate-bounce">
          <span className="text-4xl">🎉</span>
        </div>

        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-pink-600 to-indigo-600 bg-clip-text text-transparent mb-2">
          Flip-tastic Victory!
        </h2>
        <p className="text-gray-600 font-medium mb-6">
          Matches made in heaven! You completely conquered the board!
        </p>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="glass-card p-4 rounded-2xl flex flex-col justify-center border border-white/60">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Total Time</span>
            <span className="text-2xl font-extrabold text-gray-800 mt-1 font-mono">
              {formatTime(elapsedTime)}
            </span>
          </div>
          
          <div className="glass-card p-4 rounded-2xl flex flex-col justify-center border border-white/60">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Total Flips</span>
            <span className="text-2xl font-extrabold text-gray-800 mt-1">
              {moves}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onPlayAgain}
          className="w-full glass-button py-4 rounded-2xl bg-gradient-to-r from-pink-400 to-indigo-400 border border-white/60 text-white font-extrabold text-lg hover:from-pink-500 hover:to-indigo-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          Play Again 🔄
        </button>
      </div>
    </div>
  );
}
