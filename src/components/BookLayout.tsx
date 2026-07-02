import React from 'react';
import { StageData } from '../types';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';

interface Props {
  stage: StageData;
  onBack: () => void;
  children: React.ReactNode;
  gameTitle: string;
  gameSubtitle: string;
}

export default function BookLayout({ stage, onBack, children, gameTitle, gameSubtitle }: Props) {
  return (
    <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1400px] h-[85vh] min-h-[700px] flex bg-[#F8F6F0] shadow-2xl rounded-sm overflow-hidden relative"
    >
        {/* Return Button */}
        <button 
            onClick={onBack} 
            className="absolute top-8 left-8 flex items-center text-xs tracking-widest text-[#8A867D] hover:text-[#33312E] transition-colors uppercase z-10 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full"
        >
            <ArrowLeft size={14} className="mr-3" /> 返回
        </button>

        {/* Center Fold / Spine */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#DCD8CD] to-transparent z-10 -translate-x-1/2 shadow-[0_0_10px_rgba(0,0,0,0.05)]"></div>

        {/* Left Page: Narrative */}
        <div className="w-1/2 p-16 md:p-24 flex flex-col relative overflow-y-auto hide-scrollbar">
            <div className="text-[10px] tracking-[0.2em] text-[#8A867D] mb-8">{stage.chapter}</div>
            
            <h1 className="text-4xl font-serif text-[#33312E] mb-2 tracking-widest">{stage.title}</h1>
            <h2 className="text-xs font-sans tracking-[0.3em] text-[#A6A298] uppercase mb-16">{stage.subtitle}</h2>

            <div className="flex-1">
                <div className="flex items-start mb-16">
                    <span className="text-7xl font-serif text-[#6B7A6C] float-left mr-4 leading-[0.8]">{stage.firstLetter}</span>
                    <p className="text-base font-serif text-[#5C5852] leading-loose tracking-wide mt-2">
                        {stage.description}
                    </p>
                </div>

                <div className="bg-[#EFECE3] p-8 rounded-sm relative">
                    <span className="absolute -left-3 -top-3 text-5xl font-serif text-[#DCD8CD] leading-none">“</span>
                    <p className="text-sm font-serif text-[#8A867D] italic leading-loose tracking-widest">
                        {stage.quote}
                    </p>
                </div>
            </div>
            
            {/* Left page footer tasks */}
            <div className="mt-16 pt-8 border-t border-[#EBE6D9]">
                 <div className="text-[10px] tracking-widest text-[#A6A298] mb-4">参悟进度 (PROGRESS)</div>
                 <ul className="space-y-3">
                     {stage.tasks.map((task, i) => (
                         <li key={i} className="flex items-center text-xs text-[#8A867D] tracking-widest">
                             <Circle size={10} className="mr-3 text-[#DCD8CD]" />
                             {task}
                         </li>
                     ))}
                 </ul>
            </div>
        </div>

        {/* Right Page: Minigame */}
        <div className="w-1/2 p-16 md:p-24 flex flex-col relative bg-[#F4F1E9]">
            <div className="flex items-center justify-between mb-16">
                <div>
                    <div className="text-[10px] tracking-[0.2em] text-[#8A867D] uppercase mb-2">禅定仪轨 · ZEN RITUAL</div>
                    <h3 className="text-2xl font-serif text-[#33312E] tracking-widest">{gameTitle} <span className="text-sm font-sans text-[#A6A298] ml-2">({gameSubtitle})</span></h3>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center relative">
                {children}
            </div>

            <div className="mt-8 flex justify-center w-full">
                <button className="bg-[#EAE6DB] text-[#8A867D] hover:bg-[#6B7A6C] hover:text-white px-8 py-3 rounded-sm text-xs tracking-widest transition-all duration-300">
                    一键觉醒 (快速完成)
                </button>
            </div>
        </div>
    </motion.div>
  );
}
