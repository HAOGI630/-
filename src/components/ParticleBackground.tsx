import React, { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    alpha: number;
    life: number;
    randomOffset: number;
}

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        let particles: Particle[] = [];
        const numParticles = 10000; // Increased density by 5x
        
        let mouseX = -1000;
        let mouseY = -1000;

        const initParticles = () => {
            particles = [];
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.2, // Slowed down baseline velocity
                    vy: (Math.random() - 0.5) * 0.2,
                    size: Math.random() * 1.5 + 0.5,
                    alpha: Math.random() * 0.5 + 0.1,
                    life: Math.random() * 100,
                    randomOffset: Math.random() * Math.PI * 2
                });
            }
        };

        initParticles();

        let animationFrameId: number;
        let time = 0;

        const animate = () => {
            time += 0.003;
            
            // Draw background with slight trail effect
            ctx.fillStyle = 'rgba(5, 5, 5, 0.4)';
            ctx.fillRect(0, 0, width, height);

            ctx.globalCompositeOperation = 'source-over'; // Grey solid color, no glow mode

            particles.forEach(p => {
                p.life += 0.01;

                // Wave effect (ocean waves simulation using flow field)
                const waveX = Math.sin(p.y * 0.003 + time) * 0.6;
                const waveY = Math.cos(p.x * 0.003 + time * 0.8) * 0.6;
                
                // Irregular slow movement
                const irregX = Math.sin(p.life + p.randomOffset) * 0.3;
                const irregY = Math.cos(p.life + p.randomOffset) * 0.3;

                p.x += waveX + irregX + p.vx;
                p.y += waveY + irregY + p.vy;
                
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                // Mouse interaction (repel)
                const dxMouse = p.x - mouseX;
                const dyMouse = p.y - mouseY;
                const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
                
                if (distMouse < 120) {
                    const angle = Math.atan2(dyMouse, dxMouse);
                    const force = (120 - distMouse) / 120;
                    p.x += Math.cos(angle) * force * 3;
                    p.y += Math.sin(angle) * force * 3;
                }
                
                // Solid grey color
                ctx.fillStyle = `rgba(160, 160, 160, ${p.alpha})`;
                // Use fillRect instead of arc for better performance with 10k particles
                ctx.fillRect(p.x, p.y, p.size, p.size);
            });
            
            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        const handleMouseLeave = () => {
            mouseX = -1000;
            mouseY = -1000;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <canvas 
            ref={canvasRef} 
            className="absolute inset-0 z-0 pointer-events-auto"
            style={{ filter: 'blur(0.5px)' }}
        />
    );
}
