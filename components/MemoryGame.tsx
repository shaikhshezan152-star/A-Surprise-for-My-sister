
import React, { useState, useEffect } from 'react';

const symbols = ['💖', '🤍', '🦋', '✨', '🌸', '🌟'];
const gameCards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);

interface Card {
    id: number;
    symbol: string;
    isFlipped: boolean;
    isMatched: boolean;
}

const createBoard = (): Card[] =>
    gameCards.map((symbol, index) => ({
        id: index,
        symbol,
        isFlipped: false,
        isMatched: false,
    }));

const MemoryGame: React.FC = () => {
    const [cards, setCards] = useState<Card[]>(createBoard());
    const [flippedCards, setFlippedCards] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);

    useEffect(() => {
        if (flippedCards.length === 2) {
            const [firstIndex, secondIndex] = flippedCards;
            const firstCard = cards[firstIndex];
            const secondCard = cards[secondIndex];

            if (firstCard.symbol === secondCard.symbol) {
                // Match
                setCards(prev => prev.map(card =>
                    card.symbol === firstCard.symbol ? { ...card, isMatched: true } : card
                ));
            } else {
                // No match
                setTimeout(() => {
                    setCards(prev => prev.map((card, index) =>
                        index === firstIndex || index === secondIndex ? { ...card, isFlipped: false } : card
                    ));
                }, 1000);
            }
            setFlippedCards([]);
            setMoves(m => m + 1);
        }
    }, [flippedCards, cards]);

    const handleCardClick = (index: number) => {
        if (flippedCards.length < 2 && !cards[index].isFlipped) {
            setFlippedCards(prev => [...prev, index]);
            setCards(prev => prev.map((card, i) =>
                i === index ? { ...card, isFlipped: true } : card
            ));
        }
    };
    
    const isGameWon = cards.every(card => card.isMatched);
    
    const resetGame = () => {
        const newSymbols = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
        setCards(newSymbols.map((symbol, index) => ({
            id: index,
            symbol,
            isFlipped: false,
            isMatched: false,
        })));
        setFlippedCards([]);
        setMoves(0);
    };

    return (
        <div className="flex flex-col items-center p-4 h-full">
            <h3 className="text-2xl font-bold text-purple-600 mb-2">Memory Game</h3>
            <p className="text-pink-500 font-semibold mb-4">Moves: {moves}</p>
            {isGameWon ? (
                <div className="flex flex-col items-center">
                    <p className="text-2xl text-green-500 font-bold mb-4">You Win! 🎉</p>
                    <button onClick={resetGame} className="px-4 py-2 bg-pink-400 text-white rounded-lg hover:bg-pink-500 transition">Play Again</button>
                </div>
            ) : (
                <div className="grid grid-cols-4 gap-2">
                    {cards.map((card, index) => (
                        <div key={card.id} className="w-16 h-20 perspective" onClick={() => handleCardClick(index)}>
                            <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${card.isFlipped ? 'rotate-y-180' : ''}`}>
                                <div className="absolute w-full h-full backface-hidden bg-pink-300 rounded-lg flex items-center justify-center text-3xl shadow-md cursor-pointer">?</div>
                                <div className="absolute w-full h-full backface-hidden bg-purple-200 rounded-lg flex items-center justify-center text-4xl rotate-y-180 shadow-md">
                                    {card.symbol}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
             {/* FIX: Removed unsupported `jsx` prop from `<style>` tag to resolve type error. */}
             <style>{`
                .perspective { perspective: 1000px; }
                .transform-style-3d { transform-style: preserve-3d; }
                .rotate-y-180 { transform: rotateY(180deg); }
                .backface-hidden { backface-visibility: hidden; }
            `}</style>
        </div>
    );
};

export default MemoryGame;
