import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, Zap, DollarSign, Users, AlertTriangle } from 'lucide-react';

// Game Constants
const GRID_SIZE = 8;
const COSTS = { residential: 50, industrial: 100, road: 10 };
const INCOME = { residential: 5, industrial: 15 }; // Money per tick
const ENERGY_COST = { residential: 2, industrial: 5 }; // Energy used per tick

const CityBuilderGame = ({ onExit }) => {
  // Game State
  const [money, setMoney] = useState(500);
  const [population, setPopulation] = useState(0);
  const [energy, setEnergy] = useState(100);
  const [selectedTool, setSelectedTool] = useState(null); // 'residential', 'industrial', 'road'
  const [grid, setGrid] = useState(
    Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill({ type: 'empty' }))
  );

  // Game Loop (The "Engine")
  useEffect(() => {
    const gameLoop = setInterval(() => {
      let tempMoney = 0;
      let tempPop = 0;
      let tempEnergyConsumption = 0;

      // Calculate stats based on grid
      grid.forEach(row => {
        row.forEach(cell => {
          if (cell.type === 'residential') {
            tempPop += 5;
            tempMoney += 1; // Tax
            tempEnergyConsumption += ENERGY_COST.residential;
          }
          if (cell.type === 'industrial') {
            tempMoney += INCOME.industrial;
            tempEnergyConsumption += ENERGY_COST.industrial;
          }
        });
      });

      // Update State
      setMoney(prev => prev + tempMoney);
      setPopulation(tempPop);
      setEnergy(prev => Math.max(0, 100 - tempEnergyConsumption)); // Simple energy logic
    }, 2000); // Runs every 2 seconds

    return () => clearInterval(gameLoop);
  }, [grid]);

  // Handle Building
  const handleTileClick = (rowIndex, colIndex) => {
    if (!selectedTool) return;
    
    const cost = COSTS[selectedTool];
    if (money >= cost) {
      setMoney(prev => prev - cost);
      
      const newGrid = [...grid];
      newGrid[rowIndex][colIndex] = { type: selectedTool };
      setGrid(newGrid);
    }
  };

  // Helper to get tile color
  const getTileStyle = (type) => {
    switch(type) {
      case 'residential': return 'bg-blue-500 border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]';
      case 'industrial': return 'bg-amber-600 border-amber-500 shadow-[0_0_15px_rgba(217,119,6,0.5)]';
      case 'road': return 'bg-gray-600';
      default: return 'bg-slate-800/50 hover:bg-slate-700/50 border-white/5';
    }
  };

  return (
    <div className="h-full w-full bg-slate-900 text-white p-4 flex flex-col items-center relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-black -z-10"></div>

      {/* HUD (Heads Up Display) */}
      <nav className="w-full max-w-4xl flex justify-between items-center mb-6 bg-black/40 p-4 rounded-xl backdrop-blur-md border border-white/10">
        <button onClick={onExit} className="flex items-center gap-2 text-gray-400 hover:text-white transition">
          <ArrowLeft size={20} /> <span className="hidden sm:inline">Dashboard</span>
        </button>
        
        <div className="flex gap-4 md:gap-8 text-sm md:text-base font-mono font-bold">
          <div className="flex items-center gap-2 text-green-400">
            <DollarSign size={18} /> ${money}
          </div>
          <div className="flex items-center gap-2 text-blue-400">
            <Users size={18} /> {population}
          </div>
          <div className={`flex items-center gap-2 ${energy < 20 ? 'text-red-500 animate-pulse' : 'text-yellow-400'}`}>
            <Zap size={18} /> {energy}%
          </div>
        </div>
      </nav>

      {/* Main Game Area */}
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl h-full justify-center">
        
        {/* Tool Palette */}
        <div className="flex md:flex-col gap-2 bg-slate-800/50 p-3 rounded-xl border border-white/10 h-fit">
           <ToolButton tool="residential" icon={<Home size={20} />} label="Res ($50)" current={selectedTool} set={setSelectedTool} color="bg-blue-600" />
           <ToolButton tool="industrial" icon={<Zap size={20} />} label="Ind ($100)" current={selectedTool} set={setSelectedTool} color="bg-amber-600" />
           <ToolButton tool="road" icon={<LayersIcon />} label="Road ($10)" current={selectedTool} set={setSelectedTool} color="bg-gray-600" />
        </div>

        {/* The Grid (The Map) */}
        <div className="bg-slate-950 p-4 rounded-2xl border-2 border-slate-700 shadow-2xl overflow-auto">
          <div 
            className="grid gap-1"
            style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(40px, 1fr))` }}
          >
            {grid.map((row, rIndex) => (
              row.map((cell, cIndex) => (
                <motion.div
                  key={`${rIndex}-${cIndex}`}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleTileClick(rIndex, cIndex)}
                  className={`w-10 h-10 md:w-14 md:h-14 rounded-md border flex items-center justify-center cursor-pointer transition-colors ${getTileStyle(cell.type)}`}
                >
                  {cell.type === 'residential' && <Home size={16} />}
                  {cell.type === 'industrial' && <Zap size={16} />}
                </motion.div>
              ))
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

// UI Helper Component
const ToolButton = ({ tool, icon, label, current, set, color }) => (
  <button 
    onClick={() => set(tool)}
    className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all w-full
      ${current === tool ? `${color} text-white shadow-lg scale-105` : 'bg-white/5 hover:bg-white/10 text-gray-400'}
    `}
  >
    {icon}
    <span className="text-xs font-bold">{label}</span>
  </button>
);

const LayersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
);

export default CityBuilderGame;