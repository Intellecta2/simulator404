import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, RefreshCw, Trophy } from 'lucide-react';

const GRID_SIZE = 20;
const SPEEDS = { easy: 150, hard: 80 };

const SnakeGame = ({ onExit }) => {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState('RIGHT');
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  // Use ref to prevent rapid double-key presses causing self-collision
  const directionRef = useRef('RIGHT');

  const generateFood = () => {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
  };

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood());
    setDirection('RIGHT');
    directionRef.current = 'RIGHT';
    setGameOver(false);
    setScore(0);
  };

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver) return;
      
      const key = e.key;
      const current = directionRef.current;

      if (key === 'ArrowUp' && current !== 'DOWN') directionRef.current = 'UP';
      if (key === 'ArrowDown' && current !== 'UP') directionRef.current = 'DOWN';
      if (key === 'ArrowLeft' && current !== 'RIGHT') directionRef.current = 'LEFT';
      if (key === 'ArrowRight' && current !== 'LEFT') directionRef.current = 'RIGHT';
      
      // Update state for UI to react immediately (optional)
      setDirection(directionRef.current); 
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  // Game Loop
  useEffect(() => {
    if (gameOver) return;

    const moveSnake = setInterval(() => {
      setSnake((prevSnake) => {
        const head = { ...prevSnake[0] };
        const currentDir = directionRef.current;

        if (currentDir === 'UP') head.y -= 1;
        if (currentDir === 'DOWN') head.y += 1;
        if (currentDir === 'LEFT') head.x -= 1;
        if (currentDir === 'RIGHT') head.x += 1;

        // Collision: Walls
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setGameOver(true);
          return prevSnake;
        }

        // Collision: Self
        if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Eat Food
        if (head.x === food.x && head.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood());
        } else {
          newSnake.pop(); // Remove tail if not eating
        }

        return newSnake;
      });
    }, 100);

    return () => clearInterval(moveSnake);
  }, [food, gameOver, highScore]);

  return (
    <div className="h-full w-full bg-slate-950 flex flex-col items-center justify-center relative p-4">
      {/* HUD */}
      <div className="absolute top-6 w-full max-w-lg flex justify-between px-4">
        <button onClick={onExit} className="flex items-center gap-2 text-gray-400 hover:text-white">
          <ArrowLeft size={20} /> Exit
        </button>
        <div className="flex gap-6 font-mono text-xl font-bold">
           <span className="text-green-400">SCORE: {score}</span>
           <span className="text-yellow-500 flex items-center gap-2"><Trophy size={18}/> {highScore}</span>
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="relative bg-slate-900 border-4 border-slate-700 rounded-lg shadow-[0_0_50px_rgba(0,255,0,0.1)]"
        style={{ 
          width: 'min(90vw, 500px)', 
          height: 'min(90vw, 500px)',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {gameOver && (
          <div className="absolute inset-0 z-20 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm">
            <h2 className="text-4xl font-bold text-red-500 mb-4">GAME OVER</h2>
            <button onClick={resetGame} className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition">
              <RefreshCw size={20} /> Play Again
            </button>
          </div>
        )}

        {/* Render Cells */}
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          let cellClass = "border border-white/5 ";
          if (isHead) cellClass += "bg-green-400 shadow-[0_0_15px_#4ade80] z-10 rounded-sm";
          else if (isSnake) cellClass += "bg-green-600/80";
          else if (isFood) cellClass += "bg-red-500 rounded-full animate-pulse shadow-[0_0_15px_#ef4444]";

          return <div key={i} className={cellClass}></div>;
        })}
      </div>
      
      <div className="mt-6 text-gray-500 text-sm">Use Arrow Keys to Move</div>
    </div>
  );
};

export default SnakeGame;