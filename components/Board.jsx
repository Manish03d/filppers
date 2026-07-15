'use client';

import React from 'react';
import Card from './Card';

export default function Board({ cards, onCardClick }) {
  return (
    <div className="w-full max-w-2xl mx-auto glass-panel p-3 md:p-6 rounded-2xl shadow-xl transition-all duration-300">
      <div className="grid grid-cols-6 gap-1.5 sm:gap-2 md:gap-3">
        {cards.map((card) => (
          <Card 
            key={card.id} 
            card={card} 
            onClick={onCardClick} 
          />
        ))}
      </div>
    </div>
  );
}
