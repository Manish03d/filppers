'use client';

import React from 'react';

// Helper to format seconds into MM:SS
const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const pad = (num) => String(num).padStart(2, '0');
  return `${pad(minutes)}:${pad(seconds)}`;
};

export default function StatsPanel({ moves, elapsedTime, onReset }) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl glass-panel shadow-md">
      {/* Timer */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-gray-700">
        <svg className="w-5 h-5 text-pink-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500/80">Time</span>
          <span className="text-xl font-extrabold font-mono tracking-wide tabular-nums text-gray-800">
            {formatTime(elapsedTime)}
          </span>
        </div>
      </div>

      {/* Moves Count */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-gray-700">
        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 15.89M9 11l3 3L22 4"></path>
        </svg>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500/80">Flips</span>
          <span className="text-xl font-extrabold text-gray-800 tabular-nums">
            {moves}
          </span>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="glass-button px-6 py-2.5 rounded-xl text-gray-700 font-extrabold flex items-center gap-2 hover:text-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all duration-300"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.002 8.002 0 1121.21 15.89M9 11l3-3m0 0l3 3m-3-3v12"></path>
        </svg>
        Restart
      </button>
    </div>
  );
}
