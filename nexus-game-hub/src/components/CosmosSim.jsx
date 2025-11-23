import React, { useRef, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

const CosmosSim = ({ onExit }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas size
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    // Physics Variables
    const particles = [];
    const mouse = { x: undefined, y: undefined };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = `hsl(${Math.random() * 60 + 200}, 100%, 50%)`; // Blue/Purple hues
      }

      update() {
        // Mouse Gravity Logic
        if (mouse.x) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 200) {
            this.speedX += dx * 0.0005;
            this.speedY += dy * 0.0005;
          }
        }

        this.x += this.speedX;
        this.y += this.speedY;

        // Friction (slow down slightly)
        this.speedX *= 0.99;
        this.speedY *= 0.99;

        // Bounce off walls
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Init 100 particles
    for (let i = 0; i < 150; i++) particles.push(new Particle());

    // Animation Loop
    const animate = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.2)'; // Trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Mouse Interactions
    const onMouseMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-slate-950">
      <button 
        onClick={onExit} 
        className="absolute top-6 left-6 z-50 flex items-center gap-2 text-white bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 backdrop-blur-md"
      >
        <ArrowLeft size={20} /> Exit Simulation
      </button>
      
      <div className="absolute bottom-10 left-10 pointer-events-none text-white/50 z-10">
        <h2 className="text-4xl font-bold text-white">GRAVITY ENGINE</h2>
        <p>Move your mouse to attract particles.</p>
      </div>

      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
};

export default CosmosSim;