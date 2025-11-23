import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Trophy, Zap, Layers, Cpu, Activity, Brain } from 'lucide-react';

// --- GAME IMPORTS ---
import CityBuilderGame from './components/CityBuilder';
import CosmosSim from './components/CosmosSim';
import SnakeGame from './components/SnakeGame';
import TicTacToe from './components/TicTacToe';
import Game2048 from './components/Game2048';
    

// --- DATA: GAME LIST ---
const games = [
  {
    id: 1,
    title: "Neon City Builder",
    category: "Strategy",
    color: "from-blue-500 to-cyan-400",
    description: "Manage resources, zoning, and AI population growth.",
    difficulty: "Adaptive",
    icon: <Layers size={32} />
  },
  {
    id: 2,
    title: "Formula Apex",
    category: "Racing",
    color: "from-red-500 to-orange-400",
    description: "Physics-based racing with dynamic weather.",
    difficulty: "Hard",
    icon: <Zap size={32} />
  },
  {
    id: 3,
    title: "Survival Island",
    category: "RPG",
    color: "from-green-500 to-emerald-400",
    description: "Craft, hunt, and survive the night cycle.",
    difficulty: "Medium",
    icon: <Activity size={32} />
  },
  {
    id: 4,
    title: "Cosmos Sandbox",
    category: "Simulation",
    color: "from-purple-500 to-indigo-500",
    description: "Terraform planets and simulate gravity.",
    difficulty: "Relaxing",
    icon: <Cpu size={32} />
  },
  {
    id: 5,
    title: "Neon Snake",
    category: "Arcade",
    color: "from-green-400 to-lime-600",
    description: "Cyberpunk version of the classic snake game.",
    difficulty: "Fast",
    icon: <Activity size={32} />
  },
  {
    id: 6,
    title: "AI Tic-Tac-Toe",
    category: "Logic",
    color: "from-pink-500 to-rose-500",
    description: "Challenge the system AI in a logic duel.",
    difficulty: "Smart",
    icon: <Cpu size={32} />
  },
  {
  id: 7, // or '2048'
  title: "2048 Logic",
  category: "Mind",
  color: "from-yellow-400 to-orange-500",
  description: "Merge numbers to reach 2048.",
  difficulty: "Hard",
  icon: <Brain size={32} />
},// <--- Paste before the closing ] bracket
];

const GameHub = () => {
  const [activeGame, setActiveGame] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-500 selection:text-black">
      <AnimatePresence mode='wait'>
        
        {/* === CONDITIONAL RENDERING: GAME VS DASHBOARD === */}
        
        {activeGame ? (
          // ---------------- GAME VIEW ---------------- //
          <motion.div 
            key="game-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950"
          >
            {/* Logic: Check ID and load specific component */}
            {activeGame.id === 1 && <CityBuilderGame onExit={() => setActiveGame(null)} />}
            
            {activeGame.id === 4 && <CosmosSim onExit={() => setActiveGame(null)} />}
            
            {activeGame.id === 5 && <SnakeGame onExit={() => setActiveGame(null)} />}

            {activeGame.id === 6 && <TicTacToe onExit={() => setActiveGame(null)} />}

             {activeGame.id === 7 && <Game2048 onExit={() => setActiveGame(null)} />} 
            
            {/* Fallback for games not yet implemented (ID 2 & 3) */}
            {(activeGame.id !== 1 && activeGame.id !== 4) && (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <h2 className="text-3xl font-bold text-gray-400">Simulation Module Loading...</h2>
                <p className="text-gray-500">This simulator is currently compiling.</p>
                <button 
                  onClick={() => setActiveGame(null)}
                  className="px-6 py-2 bg-cyan-500 text-black font-bold rounded-full hover:bg-cyan-400 transition"
                >
                  Return to Hub
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          
          // ---------------- DASHBOARD VIEW ---------------- //
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
          >
            {/* Header */}
            <header className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
                  NEXUS<span className="text-cyan-500">.HUB</span>
                </h1>
                <p className="text-gray-400 mt-2">AI-Powered Multi-Simulation Ecosystem</p>
              </div>
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <Trophy size={18} className="text-yellow-400" />
                <span className="text-sm font-mono">LVL 12</span>
              </div>
            </header>

            {/* Featured Hero Section */}
            <section className="mb-16">
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="relative h-64 md:h-80 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/20 group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-purple-900 opacity-80 group-hover:opacity-100 transition duration-500"></div>
                <div className="absolute bottom-0 left-0 p-8 md:p-12">
                  <span className="px-3 py-1 text-xs font-bold bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/30 mb-4 inline-block">
                    TRENDING NOW
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold mb-4">Neon City Builder</h2>
                  <p className="text-gray-300 max-w-xl mb-6">Experience the next generation of procedural city generation.</p>
                  <button 
                    onClick={() => setActiveGame(games[0])}
                    className="flex items-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition"
                  >
                    <Play size={18} fill="black" /> Play Now
                  </button>
                </div>
              </motion.div>
            </section>

            {/* Games Grid */}
            <section>
              <div className="flex justify-between items-end mb-8">
                <h3 className="text-2xl font-bold">Simulation Modules</h3>
                <div className="text-sm text-gray-500">4 Active Modules</div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {games.map((game) => (
                  <motion.div
                    key={game.id}
                    whileHover={{ y: -10 }}
                    onClick={() => setActiveGame(game)}
                    className="bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-1 overflow-hidden hover:border-cyan-500/30 cursor-pointer transition group"
                  >
                    <div className={`h-32 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center relative overflow-hidden`}>
                      <div className="text-white opacity-90 drop-shadow-lg group-hover:scale-110 transition duration-500">
                        {game.icon}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-lg">{game.title}</h4>
                      </div>
                      <p className="text-sm text-gray-400 mb-4 line-clamp-2">{game.description}</p>
                      <div className="flex justify-between items-center mt-4">
                        <span className="text-xs font-mono text-gray-500 border border-white/10 px-2 py-1 rounded">
                          AI: {game.difficulty}
                        </span>
                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-cyan-500 group-hover:text-black transition">
                          <Play size={16} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GameHub;