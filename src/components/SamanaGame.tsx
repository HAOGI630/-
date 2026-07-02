import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SamanaGame() {
    const [states, setStates] = useState([false, true, false, true]); // Initial mix of light/dark

    const cards = [
        { id: 0, title: '执念', subtitle: 'OBSESSION', icon: 'M12 4v16m8-8H4' }, // Plus shape
        { id: 1, title: '虚火', subtitle: 'FALSE FIRE', icon: 'M4 4h16v16H4z M4 12h16 M12 4v16' }, // Square with cross
        { id: 2, title: '般若', subtitle: 'WISDOM', icon: 'M12 4L4 20h16z' }, // Triangle
        { id: 3, title: '浮念', subtitle: 'DRIFTING', icon: 'M4 12c4 0 4-8 8-8s4 8 8 8-4 8-8 8-4-8-8-8z' }, // Infinity-like
    ];

    const toggle = (index: number) => {
        const newStates = [...states];
        newStates[index] = !newStates[index];
        setStates(newStates);
    };

    return (
        <div className="w-full flex flex-col items-center">
            <p className="text-xs text-[#8A867D] mb-12 tracking-widest text-center max-w-sm leading-loose">
                分辩这些卡片，直到它们达到某种平衡。点击卡片将其在“执念”与“空无”之间切换，找到“觉醒”的解。
            </p>

            <div className="grid grid-cols-2 gap-6 w-full max-w-md">
                {cards.map((card, idx) => {
                    const isActive = states[idx];
                    return (
                        <motion.div
                            key={card.id}
                            onClick={() => toggle(idx)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`
                                cursor-pointer h-48 rounded-2xl p-6 flex flex-col justify-between items-center transition-colors duration-500
                                ${isActive ? 'bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#EBE6D9]' : 'bg-[#2A2C2B] shadow-inner border border-transparent'}
                            `}
                        >
                            <div className="w-full flex justify-between items-start">
                                <span className={`text-lg font-serif ${isActive ? 'text-[#33312E]' : 'text-[#A6A298]'}`}>{card.title}</span>
                            </div>
                            
                            <svg viewBox="0 0 24 24" className={`w-12 h-12 ${isActive ? 'stroke-[#8A867D]' : 'stroke-[#6B7A6C]'} fill-none`} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                <path d={card.icon} />
                            </svg>

                            <span className={`text-[9px] tracking-[0.2em] w-full text-right ${isActive ? 'text-[#A6A298]' : 'text-[#5C5852]'}`}>{card.subtitle}</span>
                        </motion.div>
                    );
                })}
            </div>
            
            <p className="mt-12 text-xs text-[#A6A298] tracking-widest text-center">
                 已点亮执念：<span className="text-[#6B7A6C] font-bold">{states.filter(Boolean).length} / 4</span>
            </p>
        </div>
    )
}
