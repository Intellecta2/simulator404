import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RotateCcw, HelpCircle } from 'lucide-react';
import TutorialModal from './TutorialModal';
import confetti from 'canvas-confetti';

const Game2048 = ({ onExit }) => {
  const [board, setBoard] = useState(Array(16).fill(0));
  const [score, setScore] = useState(0);
  const [showTutorial, setShowTutorial] = useState(true);

  const initializeGame = () => {
    const newBoard = Array(16).fill(0);
    addNewTile(newBoard);
    addNewTile(newBoard);
    setBoard(newBoard);
    setScore(0);
  };

  const addNewTile = (currentBoard) => {
    const emptyIndices = currentBoard.map((val, idx) => val === 0 ? idx : null).filter(val => val !== null);
    if (emptyIndices.length > 0) {
      const idx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
      currentBoard[idx] = Math.random() < 0.9 ? 2 : 4;
    }
  };

  const move = (direction) => {
    let newBoard = [...board];
    let moved = false;
    let addedScore = 0;

    const getRow = (r) => [r*4, r*4+1, r*4+2, r*4+3];
    const getCol = (c) => [c, c+4, c+8, c+12];

    const processLine = (indices) => {
      let line = indices.map(i => newBoard[i]);
      let filtered = line.filter(v => v !== 0);
      
      for(let i = 0; i < filtered.length - 1; i++) {
        if(filtered[i] === filtered[i+1]) {
          filtered[i] *= 2;
          addedScore += filtered[i];
          filtered[i+1] = 0;
          if(filtered[i] === 2048) confetti();
        }
      }
      filtered = filtered.filter(v => v !== 0);
      while(filtered.length < 4) filtered.push(0);
      return filtered;
    };

    if (direction === 'LEFT' || direction === 'RIGHT') {
      for(let r=0; r<4; r++) {
        const indices = getRow(r);
        if(direction === 'RIGHT') indices.reverse();
        const processed = processLine(indices);
        if(direction === 'RIGHT') processed.reverse();
        indices.forEach((idx, i) => { if(newBoard[idx] !== processed[i]) moved = true; newBoard[idx] = processed[i]; });
      }
    } else {
      for(let c=0; c<4; c++) {
        const indices = getCol(c);
        if(direction === 'DOWN') indices.reverse();
        const processed = processLine(indices);
        if(direction === 'DOWN') processed.reverse();
        indices.forEach((idx, i) => { if(newBoard[idx] !== processed[i]) moved = true; newBoard[idx] = processed[i]; });
      }
    }

    if (moved) {
      addNewTile(newBoard);
      setBoard(newBoard);
      setScore(s => s + addedScore);
    }
  };

  useEffect(() => {
    initializeGame();
    const handleKey = (e) => {
      if(e.key === 'ArrowUp') move('UP');
      if(e.key === 'ArrowDown') move('DOWN');
      if(e.key === 'ArrowLeft') move('LEFT');
      if(e.key === 'ArrowRight') move('RIGHT');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const getTileColor = (val) => {
    const colors = {
      0: 'bg-slate-800', 2: 'bg-slate-700 text-white', 4: 'bg-slate-600 text-white',
      8: 'bg-cyan-600 text-white', 16: 'bg-cyan-500 text-white', 32: 'bg-blue-600 text-white',
      64: 'bg-blue-500 text-white', 128: 'bg-indigo-600 text-white', 256: 'bg-indigo-500 text-white',
      512: 'bg-purple-600 text-white', 1024: 'bg-purple-500 text-white', 2048: 'bg-yellow-500 text-black shadow-[0_0_20px_#eab308]'
    };
    return colors[val] || 'bg-yellow-600 text-black';
  };

  return (
    <div className="h-full w-full bg-slate-950 flex flex-col items-center justify-center relative p-4">
      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} title="2048 Logic" 
        instructions={["Use Arrow Keys to slide tiles.", "Same numbers merge into one (2+2=4).", "Reach the 2048 tile to win!"]} 
      />
      <div className="w-full max-w-md flex justify-between items-center mb-8">
        <button onClick={onExit} className="p-2 hover:bg-white/10 rounded-full"><ArrowLeft /></button>
        <div className="flex gap-4">
          <div className="bg-slate-800 px-6 py-2 rounded-lg"><span className="text-xs text-gray-400 block">SCORE</span><span className="font-bold text-xl">{score}</span></div>
          <button onClick={() => setShowTutorial(true)} className="p-2 bg-slate-800 rounded-lg"><HelpCircle /></button>
          <button onClick={initializeGame} className="p-2 bg-cyan-600 rounded-lg"><RotateCcw /></button>
        </div>
      </div>
      <div className="bg-slate-900 p-4 rounded-xl border border-white/10">
        <div className="grid grid-cols-4 gap-3 w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
          {board.map((val, i) => (
            <AnimatePresence key={i} mode='popLayout'>
              <motion.div 
                key={`${i}-${val}`}
                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className={`rounded-lg flex items-center justify-center text-2xl md:text-4xl font-bold transition-colors duration-200 ${getTileColor(val)}`}
              >
                {val !== 0 && val}
              </motion.div>
            </AnimatePresence>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Game2048;