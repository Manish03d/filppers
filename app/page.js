'use client';

import React from 'react';
import useMemoryGame from '../hooks/useMemoryGame';
import Board from '../components/Board';
import StatsPanel from '../components/StatsPanel';
import WinModal from '../components/WinModal';

export default function Home() {
  const {
    cards,
    moves,
    elapsedTime,
    isWon,
    handleCardClick,
    resetGame,
  } = useMemoryGame();

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 w-full max-w-4xl mx-auto z-10">
      
      {/* Playful Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent filter drop-shadow-sm select-none tracking-tight">
          Flipper!
        </h1>
        <p className="text-gray-600/90 font-medium text-sm md:text-base mt-2 max-w-md mx-auto">
          Flip the cards, match the pairs, and stretch your memory muscles! 🧠✨
        </p>
      </div>

      {/* Stats and Controls */}
      <StatsPanel 
        moves={moves} 
        elapsedTime={elapsedTime} 
        onReset={resetGame} 
      />

      {/* Game Board */}
      <Board 
        cards={cards} 
        onCardClick={handleCardClick} 
      />

      {/* Victory Celebration Modal */}
      <WinModal 
        isOpen={isWon} 
        moves={moves} 
        elapsedTime={elapsedTime} 
        onPlayAgain={resetGame} 
      />

      {/* Footer Info */}
      <footer className="mt-8 text-center text-xs font-bold text-gray-500/70 select-none">
        Built with Next.js App Router & Tailwind CSS v4 🚀
      </footer>

    </main>
  );
}
