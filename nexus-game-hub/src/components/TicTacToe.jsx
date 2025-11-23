import React, { useState, useEffect } from 'react';
import { ArrowLeft, Cpu, User } from 'lucide-react';
import { motion } from 'framer-motion';

const TicTacToe = ({ onExit }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState(null); // 'X', 'O', or 'Draw'

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
      [0, 4, 8], [2, 4, 6]             // Diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (!squares.includes(null)) return 'Draw';
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner || !isPlayerTurn) return;

    const newBoard = [...board];
    newBoard[index] = 'X'; // Player is X
    setBoard(newBoard);
    setIsPlayerTurn(false);
  };

  // AI Turn Logic
  useEffect(() => {
    const result = checkWinner(board);
    if (result) {
      setWinner(result);
      return;
    }

    if (!isPlayerTurn) {
      // Simulate "thinking" delay
      const timer = setTimeout(() => {
        const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
        if (emptyIndices.length > 0) {
          // Simple AI: Random Move (Upgrade to Minimax for 'Hard' mode)
          const randomIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          const newBoard = [...board];
          newBoard[randomIdx] = 'O';
          setBoard(newBoard);
          setIsPlayerTurn(true);
        }
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [board, isPlayerTurn]);

  return (
    <div className="h-full w-full bg-slate-950 flex flex-col items-center justify-center p-4">
      <button onClick={onExit} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> Dashboard
      </button>

      <div className="text-center mb-8">
        <h2 className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2">
          AI DUEL
        </h2>
        <div className="flex justify-center gap-8 text-lg font-bold">
          <span className={`flex items-center gap-2 ${isPlayerTurn ? 'text-cyan-400' : 'text-gray-600'}`}>
            <User /> YOU (X)
          </span>
          <span className={`flex items-center gap-2 ${!isPlayerTurn ? 'text-purple-400' : 'text-gray-600'}`}>
            <Cpu /> AI (O)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 bg-slate-800 p-2 rounded-xl">
        {board.map((cell, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleClick(i)}
            className={`w-24 h-24 md:w-32 md:h-32 text-5xl font-black rounded-lg flex items-center justify-center transition-colors
              ${cell === 'X' ? 'bg-cyan-900/50 text-cyan-400' : cell === 'O' ? 'bg-purple-900/50 text-purple-400' : 'bg-slate-900 hover:bg-slate-800'}
            `}
          >
            {cell && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>{cell}</motion.span>}
          </motion.button>
        ))}
      </div>

      {winner && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">
            {winner === 'Draw' ? "SYSTEM STALEMATE" : winner === 'X' ? "PLAYER VICTORIOUS" : "AI DOMINATION"}
          </h3>
          <button 
            onClick={() => { setBoard(Array(9).fill(null)); setWinner(null); setIsPlayerTurn(true); }}
            className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition"
          >
            REMATCH
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default TicTacToe;