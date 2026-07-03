import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onStart: () => void;
  key?: React.Key;
}

export default function StartScreen({ onStart }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const numParticles = 2000;
    const particles = Array.from({ length: numParticles }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      life: Math.random() * 200,
      maxLife: 100 + Math.random() * 200
    }));

    // Initial clear
    ctx.fillStyle = '#FCFBF8';
    ctx.fillRect(0, 0, width, height);

    let time = 0;

    const animate = () => {
      // Fade out previous frames to create trails
      ctx.fillStyle = 'rgba(252, 251, 248, 0.05)'; 
      ctx.fillRect(0, 0, width, height);

      time += 0.002; 

      // Yellow color
      ctx.strokeStyle = 'rgba(212, 182, 113, 0.4)'; 
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let i = 0; i < numParticles; i++) {
        const p = particles[i];

        // Pseudo-random noise field for fluid/curl effect
        const nx = p.x * 0.002;
        const ny = p.y * 0.002;
        const angle = (Math.sin(nx + time) * Math.cos(ny - time) + 
                       Math.sin(nx * 2 - time) * Math.cos(ny * 2 + time) * 0.5) * Math.PI * 2;

        const speed = 1.5;
        p.vx += Math.cos(angle) * 0.1;
        p.vy += Math.sin(angle) * 0.1;

        // Friction
        p.vx *= 0.95;
        p.vy *= 0.95;

        const lastX = p.x;
        const lastY = p.y;

        p.x += p.vx;
        p.y += p.vy;

        p.life++;

        let reset = false;
        if (p.x < 0 || p.x > width || p.y < 0 || p.y > height || p.life > p.maxLife) {
            reset = true;
        }

        if (reset) {
            p.x = Math.random() * width;
            p.y = Math.random() * height;
            p.vx = 0;
            p.vy = 0;
            p.life = 0;
        } else {
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(p.x, p.y);
        }
      }
      ctx.stroke();

      requestAnimationFrame(animate);
    };

    const frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center w-full h-screen bg-[#FCFBF8] text-[#33312E] relative overflow-hidden"
    >
        {/* Canvas Fluid Flow Background */}
        <canvas 
            ref={canvasRef} 
            className="absolute inset-0 z-0 pointer-events-none"
        />

        {/* Central Content */}
        <div className="z-10 flex flex-col items-center">
            <h2 className="text-sm tracking-[0.5em] text-[#8C867B] mb-6 uppercase">Hermann Hesse</h2>
            <h1 className="text-8xl font-serif mb-12 tracking-widest relative">
                番仔侨鉴
                <div className="absolute -inset-10 bg-gradient-to-r from-transparent via-[#EAD18F]/10 to-transparent blur-3xl -z-10 rounded-full mix-blend-multiply"></div>
            </h1>
            
            <p className="text-lg font-serif italic text-[#5C5852] mb-16 tracking-widest max-w-lg text-center leading-loose">
                “我曾是沙门，我曾是鸟兽，我曾是鱼虫。<br/>我曾是万物，而今我只是我自己。”
            </p>

            <button 
                onClick={onStart}
                className="bg-[#2C2A28] text-[#F0EBE1] px-12 py-4 rounded-sm tracking-widest text-sm hover:bg-[#1A1816] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
                翻开书卷
            </button>
        </div>
    </motion.div>
  );
}
