
import React, { useState } from 'react';

type Player = '💖' | '🤍';
type SquareValue = Player | null;

const Square: React.FC<{ value: SquareValue; onClick: () => void }> = ({ value, onClick }) => (
    <button
        onClick={onClick}
        className="w-20 h-20 bg-pink-100 rounded-lg flex items-center justify-center text-4xl font-bold transition-transform transform hover:scale-105 shadow-md"
    >
        {value}
    </button>
);

const calculateWinner = (squares: SquareValue[]): Player | null => {
    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
};

const TicTacToe: React.FC = () => {
    const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));
    const [currentPlayer, setCurrentPlayer] = useState<Player>('💖');
    const winner = calculateWinner(board);

    const handleClick = (i: number) => {
        if (winner || board[i]) return;
        const newBoard = board.slice();
        newBoard[i] = currentPlayer;
        setBoard(newBoard);
        setCurrentPlayer(currentPlayer === '💖' ? '🤍' : '💖');
    };
    
    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setCurrentPlayer('💖');
    };

    const status = winner
        ? `Winner: ${winner}`
        : board.every(Boolean)
        ? "It's a draw!"
        : `Next player: ${currentPlayer}`;

    return (
        <div className="flex flex-col items-center p-4">
            <h3 className="text-2xl font-bold text-purple-600 mb-4">Tic-Tac-Toe</h3>
            <div className="text-lg text-pink-500 font-semibold mb-4">{status}</div>
            <div className="grid grid-cols-3 gap-2">
                {board.map((_, i) => (
                    <Square key={i} value={board[i]} onClick={() => handleClick(i)} />
                ))}
            </div>
            <button
                onClick={resetGame}
                className="mt-6 px-4 py-2 bg-pink-400 text-white rounded-lg hover:bg-pink-500 transition"
            >
                Play Again
            </button>
        </div>
    );
};

export default TicTacToe;
   