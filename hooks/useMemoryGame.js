'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

// Generates and shuffles 18 pairs of numbers for a 6x6 grid
const generateBoard = () => {
  const pairs = [];
  for (let i = 1; i <= 18; i++) {
    pairs.push(i, i);
  }

  // Fisher-Yates Shuffle
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }

  return pairs.map((value, index) => ({
    id: index,
    value,
    isFlipped: false,
    isMatched: false,
  }));
};

export default function useMemoryGame() {
  const [cards, setCards] = useState([]);
  const [flippedIds, setFlippedIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isWon, setIsWon] = useState(false);
  
  // Timer states
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  
  const timerRef = useRef(null);

  // Initialize the game
  const resetGame = useCallback(() => {
    // Clear any active timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    setCards(generateBoard());
    setFlippedIds([]);
    setMoves(0);
    setIsProcessing(false);
    setIsWon(false);
    setStartTime(null);
    setElapsedTime(0);
  }, []);

  // Initialize board on mount
  useEffect(() => {
    resetGame();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetGame]);

  // Timer Effect
  useEffect(() => {
    if (startTime && !isWon) {
      timerRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [startTime, isWon]);

  // Core card click logic
  const handleCardClick = useCallback((id) => {
    if (isProcessing) return;
    
    const clickedCard = cards.find(card => card.id === id);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;

    // Start timer on the first card click
    if (!startTime) {
      setStartTime(Date.now());
    }

    // Flip the clicked card
    setCards(prevCards => 
      prevCards.map(card => card.id === id ? { ...card, isFlipped: true } : card)
    );

    const nextFlipped = [...flippedIds, id];
    setFlippedIds(nextFlipped);

    // Check match when 2 cards are flipped
    if (nextFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [firstId, secondId] = nextFlipped;
      const firstCard = cards.find(c => c.id === firstId);
      
      // ClickedCard is the second card
      if (firstCard.value === clickedCard.value) {
        // MATCH
        setCards(prevCards => 
          prevCards.map(card => 
            card.id === firstId || card.id === secondId 
              ? { ...card, isMatched: true } 
              : card
          )
        );
        setFlippedIds([]);
        
        // Check if won
        const allMatched = cards.every(card => 
          card.id === firstId || card.id === secondId ? true : card.isMatched
        );
        if (allMatched) {
          setIsWon(true);
        }
      } else {
        // MISMATCH
        setIsProcessing(true);
        setTimeout(() => {
          setCards(prevCards => 
            prevCards.map(card => 
              card.id === firstId || card.id === secondId 
                ? { ...card, isFlipped: false } 
                : card
            )
          );
          setFlippedIds([]);
          setIsProcessing(false);
        }, 1000);
      }
    }
  }, [cards, flippedIds, startTime, isProcessing]);

  return {
    cards,
    moves,
    elapsedTime,
    isWon,
    handleCardClick,
    resetGame
  };
}
