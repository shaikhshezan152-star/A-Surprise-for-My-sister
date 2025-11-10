
import React, { useState, useEffect, useRef } from 'react';

const GAME_WIDTH = 300;
const GAME_HEIGHT = 400;
const BASKET_WIDTH = 60;
const HEART_SIZE = 30;

interface Heart {
    id: number;
    x: number;
    y: number;
}

const CatchTheHeartGame: React.FC = () => {
    const [basketX, setBasketX] = useState(GAME_WIDTH / 2 - BASKET_WIDTH / 2);
    const [hearts, setHearts] = useState<Heart[]>([]);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const gameAreaRef = useRef<HTMLDivElement>(null);
    // FIX: The `useRef` hook requires an initial value. It was called without arguments, causing an error.
    // Initializing with `null` and updating the type to `number | null`.
    const animationFrameId = useRef<number | null>(null);

    const gameLoop = () => {
        // Move hearts down
        setHearts(prevHearts => {
            const newHearts: Heart[] = [];
            let caught = false;
            for (const heart of prevHearts) {
                const newY = heart.y + 3;
                if (newY > GAME_HEIGHT) {
                    // Heart missed
                    setGameOver(true);
                    continue;
                }

                // Collision detection
                if (
                    newY + HEART_SIZE >= GAME_HEIGHT - 20 &&
                    heart.x + HEART_SIZE > basketX &&
                    heart.x < basketX + BASKET_WIDTH
                ) {
                    setScore(s => s + 10);
                    caught = true;
                } else {
                    newHearts.push({ ...heart, y: newY });
                }
            }
            if (caught) {
                // simple feedback
            }
            return newHearts;
        });

        // Add new heart
        if (Math.random() < 0.04) {
             setHearts(prev => [
                ...prev,
                { id: Date.now(), x: Math.random() * (GAME_WIDTH - HEART_SIZE), y: -HEART_SIZE }
            ]);
        }

        animationFrameId.current = requestAnimationFrame(gameLoop);
    };

    useEffect(() => {
        if (!gameOver) {
            animationFrameId.current = requestAnimationFrame(gameLoop);
        } else {
            if (animationFrameId.current !== null) {
                cancelAnimationFrame(animationFrameId.current);
            }
        }
        return () => {
            if (animationFrameId.current !== null) {
                cancelAnimationFrame(animationFrameId.current);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [gameOver, basketX]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (gameAreaRef.current) {
            const rect = gameAreaRef.current.getBoundingClientRect();
            let newX = e.clientX - rect.left - BASKET_WIDTH / 2;
            if (newX < 0) newX = 0;
            if (newX > GAME_WIDTH - BASKET_WIDTH) newX = GAME_WIDTH - BASKET_WIDTH;
            setBasketX(newX);
        }
    };
    
    const resetGame = () => {
        setHearts([]);
        setScore(0);
        setGameOver(false);
    };

    return (
        <div className="flex flex-col items-center p-4 h-full justify-between">
            <h3 className="text-2xl font-bold text-purple-600 mb-2">Catch the Hearts</h3>
            <p className="text-pink-500 font-semibold mb-2">Score: {score}</p>
            <div
                ref={gameAreaRef}
                onMouseMove={handleMouseMove}
                className="relative bg-purple-100 rounded-lg overflow-hidden cursor-pointer shadow-inner"
                style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
            >
                {gameOver ? (
                    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white">
                        <p className="text-3xl font-bold">Game Over</p>
                        <p>Final Score: {score}</p>
                        <button onClick={resetGame} className="mt-4 px-4 py-2 bg-pink-500 rounded-lg">Play Again</button>
                    </div>
                ) : (
                    <>
                        {hearts.map(heart => (
                            <div key={heart.id} className="absolute text-2xl" style={{ left: heart.x, top: heart.y }}>
                                💖
                            </div>
                        ))}
                        <div
                            className="absolute bottom-0 text-5xl"
                            style={{ left: basketX, width: BASKET_WIDTH }}
                        >
                           🧺
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CatchTheHeartGame;
