import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function AnimismGame() {
    const [lines, setLines] = useState<{x1:number, y1:number, x2:number, y2:number}[]>([]);
    const [activeDot, setActiveDot] = useState<{id: string, x:number, y:number} | null>(null);

    // 5 nodes: corners and center of a square
    const dots = [
        { id: 'top-left', x: 20, y: 20, label: '肉身之眼' }, 
        { id: 'top-right', x: 80, y: 20, label: '流水' },
        { id: 'center', x: 50, y: 50, label: '自我' },
        { id: 'bottom-left', x: 20, y: 80, label: '飞鸟' }, 
        { id: 'bottom-right', x: 80, y: 80, label: '磐石' },
    ];

    const handleDotClick = (dot: typeof dots[0]) => {
        if (!activeDot) {
            setActiveDot(dot);
        } else {
            // Check if line already exists (bidirectional)
            const exists = lines.some(l => 
                (l.x1 === activeDot.x && l.y1 === activeDot.y && l.x2 === dot.x && l.y2 === dot.y) ||
                (l.x1 === dot.x && l.y1 === dot.y && l.x2 === activeDot.x && l.y2 === activeDot.y)
            );
            
            if (!exists && activeDot.id !== dot.id) {
                setLines([...lines, { x1: activeDot.x, y1: activeDot.y, x2: dot.x, y2: dot.y }]);
            }
            setActiveDot(dot);
        }
    }

    return (
        <div className="w-full flex flex-col items-center">
             <p className="text-xs text-[#8A867D] mb-12 tracking-widest text-center max-w-sm leading-loose">
                点击连接图中的节点。将“自我”与外物（流水、飞鸟、磐石）相连，打破二元对立的幻象，构建“万物皆有灵”的路径。
            </p>

            <div className="relative w-80 h-80 mb-8 bg-white rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-[#EBE6D9]">
                <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0">
                    {/* Grid background */}
                    <line x1="20" y1="20" x2="80" y2="20" stroke="#F4F1E9" strokeWidth="0.5" strokeDasharray="2" />
                    <line x1="20" y1="80" x2="80" y2="80" stroke="#F4F1E9" strokeWidth="0.5" strokeDasharray="2" />
                    <line x1="20" y1="20" x2="20" y2="80" stroke="#F4F1E9" strokeWidth="0.5" strokeDasharray="2" />
                    <line x1="80" y1="20" x2="80" y2="80" stroke="#F4F1E9" strokeWidth="0.5" strokeDasharray="2" />

                    {/* Drawn lines */}
                    {lines.map((line, i) => (
                        <motion.line 
                            key={i} 
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} 
                            stroke="#D4B671" // Golden path color
                            strokeWidth="1.5" 
                            strokeLinecap="round" 
                        />
                    ))}

                    {/* Interactive dots */}
                    {dots.map((dot) => {
                        const isActive = activeDot?.id === dot.id;
                        return (
                            <g key={dot.id} onClick={() => handleDotClick(dot)} className="cursor-pointer group">
                                {/* Invisible larger hit area */}
                                <circle cx={dot.x} cy={dot.y} r="8" fill="transparent" />
                                
                                {/* Outer ring for active state */}
                                {isActive && (
                                    <circle cx={dot.x} cy={dot.y} r="5" fill="none" stroke="#D4B671" strokeWidth="0.5" className="animate-pulse" />
                                )}
                                
                                {/* Main dot */}
                                <circle
                                    cx={dot.x}
                                    cy={dot.y}
                                    r="2"
                                    fill={isActive ? "#D4B671" : "#A6A298"}
                                    className="group-hover:fill-[#D4B671] transition-colors"
                                />
                                
                                {/* Labels */}
                                <text 
                                    x={dot.x} 
                                    y={dot.y - 6} 
                                    textAnchor="middle" 
                                    className={`text-[4px] font-sans tracking-widest ${isActive ? 'fill-[#8A867D]' : 'fill-[#C2CDBE]'}`}
                                >
                                    {dot.label}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>
            
            <button 
                className="text-xs tracking-widest text-[#A6A298] hover:text-[#33312E] transition-colors" 
                onClick={() => {setLines([]); setActiveDot(null)}}
            >
                重置连接 (RESET)
            </button>
        </div>
    )
}
