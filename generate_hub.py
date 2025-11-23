import os

# Define the project name
project_name = "nexus-game-hub"

# Define the file structure and content
files = {
    f"{project_name}/package.json": """{
  "name": "nexus-game-hub",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^10.16.4",
    "lucide-react": "^0.292.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.53.0",
    "eslint-plugin-react": "^7.33.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.4",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "vite": "^5.0.0"
  }
}""",

    f"{project_name}/vite.config.js": """import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})""",

    f"{project_name}/tailwind.config.js": """/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}""",

    f"{project_name}/postcss.config.js": """export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}""",

    f"{project_name}/index.html": """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nexus Hub | AI Simulators</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>""",

    f"{project_name}/src/index.css": """@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #020617; /* Slate 950 */
  color: #ffffff;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #0f172a; 
}
::-webkit-scrollbar-thumb {
  background: #334155; 
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #475569; 
}""",

    f"{project_name}/src/main.jsx": """import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)""",

    f"{project_name}/src/components/CityBuilder.jsx": """import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const CityBuilderGame = ({ onExit }) => {
  const [resources, setResources] = useState({ energy: 100, pop: 50 });
  
  useEffect(() => {
    const interval = setInterval(() => {
      setResources(prev => ({
        energy: prev.energy + 1,
        pop: prev.pop + Math.floor(Math.random() * 3)
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 text-white p-6 flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      <nav className="flex justify-between items-center mb-8 z-10">
        <button onClick={onExit} className="flex items-center gap-2 text-gray-400 hover:text-white transition">
          <ArrowLeft size={20} /> Exit Sim
        </button>
        <div className="flex gap-6 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
          <span className="text-cyan-400 font-mono">ENERGY: {resources.energy}</span>
          <span className="text-pink-400 font-mono">POP: {resources.pop}</span>
        </div>
      </nav>

      <div className="flex-1 flex justify-center items-center z-10">
        <div className="text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-800/80 border border-cyan-500/30 p-12 rounded-2xl shadow-2xl backdrop-blur-xl"
          >
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              City Core v1.0
            </h2>
            <p className="text-gray-400 mb-8">AI Mayor Module is Active...</p>
            <div className="grid grid-cols-2 gap-4">
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold transition shadow-lg shadow-blue-500/20">
                Build Residential
              </button>
              <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-bold transition shadow-lg shadow-purple-500/20">
                Upgrade Grid
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CityBuilderGame;""",

    f"{project_name}/src/App.jsx": """import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Trophy, Zap, Settings, Layers, Cpu, Activity } from 'lucide-react';
import CityBuilderGame from './components/CityBuilder';

// Data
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
  }
];

const GameHub = () => {
  const [activeGame, setActiveGame] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-500 selection:text-black">
      <AnimatePresence mode='wait'>
        
        {activeGame && activeGame.id === 1 ? (
          <motion.div 
            key="game-screen"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="h-screen w-full fixed inset-0 z-50"
          >
            <CityBuilderGame onExit={() => setActiveGame(null)} />
          </motion.div>
        ) : (
          
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
          >
            <header className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
                  NEXUS<span className="text-cyan-500">.HUB</span>
                </h1>
                <p className="text-gray-400 mt-2">AI-Powered Multi-Simulation Ecosystem</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                  <Trophy size={18} className="text-yellow-400" />
                  <span className="text-sm font-mono">LVL 12</span>
                </div>
              </div>
            </header>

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
                  <p className="text-gray-300 max-w-xl mb-6">Experience the next generation of procedural city generation powered by neural networks.</p>
                  <button 
                    onClick={() => setActiveGame(games[0])}
                    className="flex items-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition"
                  >
                    <Play size={18} fill="black" /> Play Now
                  </button>
                </div>
              </motion.div>
            </section>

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
                    className="bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-1 overflow-hidden hover:border-white/20 transition group"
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
                        <button 
                          onClick={() => setActiveGame(game)}
                          className="p-2 rounded-full bg-white/5 hover:bg-cyan-500 hover:text-black transition"
                        >
                          <Play size={16} />
                        </button>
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

export default GameHub;"""
}

def create_project():
    # Create Directories
    os.makedirs(f"{project_name}/src/components", exist_ok=True)
    
    # Write files
    for filepath, content in files.items():
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Created: {filepath}")

    print(f"\\n✅ Project '{project_name}' created successfully!")
    print("👉 Next Steps:")
    print(f"1. cd {project_name}")
    print("2. npm install")
    print("3. npm run dev")

if __name__ == "__main__":
    create_project()