
import React from 'react';
import MemoryGame from './MemoryGame';
import CatchTheHeartGame from './CatchTheHeartGame';

interface GamesProps {
    onFinalSurpriseClick: () => void;
}

const Games: React.FC<GamesProps> = ({ onFinalSurpriseClick }) => {
    return (
        <div className="flex flex-col items-center justify-center w-full">
            <div className="text-center mb-8 bg-white/60 backdrop-blur-md p-4 rounded-2xl shadow-xl">
                 <h2 className="font-pacifico text-3xl md:text-5xl text-purple-600">A Little Fun For You!</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto">
                 <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-lg shadow-pink-200/50">
                    <MemoryGame />
                </div>
                <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-lg shadow-pink-200/50">
                    <CatchTheHeartGame />
                </div>
            </div>

            <button
                onClick={onFinalSurpriseClick}
                className="mt-12 px-8 py-3 bg-purple-500 text-white font-bold text-lg rounded-full shadow-lg hover:bg-purple-600 transform hover:scale-110 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-300"
            >
                One Last Surprise... 💫
            </button>
        </div>
    );
};

export default Games;