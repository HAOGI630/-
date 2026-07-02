import React from 'react';
import { stages } from '../data';
import { motion } from 'framer-motion';

interface Props {
  onSelectStage: (id: string) => void;
}

const bookColors = [
  "bg-[#F8F6F0] group-hover:bg-[#FFFFFF]", // Cream
  "bg-[#E8EDDF] group-hover:bg-[#F2F7E9]", // Sage
  "bg-[#F0EBE1] group-hover:bg-[#FAF5EB]", // Warm Sand
  "bg-[#E3E8EC] group-hover:bg-[#EDF2F6]"  // Slate
];

export default function MainMenu({ onSelectStage }: Props) {
  return (
    <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-start justify-center w-full min-h-screen bg-minnan p-12 md:p-24"
    >
        <div className="mb-16">
            <h1 className="text-4xl font-serif text-[#F0EBE1] tracking-widest mb-4">番仔楼与华侨故事</h1>
            <h2 className="text-[10px] font-sans tracking-[0.3em] text-[#C2CDBE] uppercase">Siddhartha's Enlightenment Journey</h2>
        </div>

        <div className="flex gap-8 overflow-x-auto pb-12 w-full snap-x snap-mandatory hide-scrollbar">
            {stages.map((stage, index) => (
                <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                    className="w-[320px] shrink-0 h-[480px] snap-center relative cursor-pointer group mb-4 mr-6"
                    onClick={() => onSelectStage(stage.id)}
                >
                    {/* Book Thickness / Pages Layers */}
                    <div className="absolute inset-0 bg-[#E8E6E1] rounded-r-2xl rounded-l-sm translate-x-4 translate-y-2 shadow-[15px_15px_30px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-3 group-hover:shadow-[20px_20px_40px_rgba(0,0,0,0.3)] border border-[#C2BCA8]/40"></div>
                    <div className="absolute inset-0 bg-[#F0EFEB] rounded-r-2xl rounded-l-sm translate-x-3 translate-y-1.5 transition-transform duration-500 group-hover:translate-x-4.5 group-hover:translate-y-2 border border-[#E8E6E1]/50"></div>
                    <div className="absolute inset-0 bg-[#F6F5F2] rounded-r-2xl rounded-l-sm translate-x-1.5 translate-y-0.5 transition-transform duration-500 group-hover:translate-x-2.5 group-hover:translate-y-1 border border-[#F0EFEB]/50"></div>

                    {/* Main Book Cover */}
                    <div className={`absolute inset-0 rounded-r-2xl rounded-l-sm p-10 flex flex-col overflow-hidden transition-all duration-500 group-hover:-translate-y-1 group-hover:-translate-x-1 border border-black/10 z-10 ${!stage.coverImage ? bookColors[index % bookColors.length] : 'bg-[#1a1a1a]'}`}>
                        
                        {/* Cover Image Background */}
                        {stage.coverImage && (
                            <div 
                                className="absolute inset-0 bg-cover bg-center opacity-90 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105 transform"
                                style={{ backgroundImage: `url(${stage.coverImage})` }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"></div>
                            </div>
                        )}

                        {/* Spine left edge shadow/gradient & Crease */}
                        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/30 via-black/10 to-transparent rounded-l-sm z-10 pointer-events-none"></div>
                        <div className="absolute left-5 top-0 bottom-0 w-px bg-black/20 shadow-[1px_0_2px_rgba(255,255,255,0.2)] z-10 pointer-events-none"></div>

                    <div className="text-center mb-12 relative z-10">
                        <span className={`text-[10px] tracking-[0.2em] uppercase border px-3 py-1 rounded-full ${stage.coverImage ? 'text-[#F8F6F0] border-[#F8F6F0]' : 'text-[#8A867D] border-[#8A867D]'}`}>{stage.chapter}</span>
                    </div>

                    <h3 className={`text-3xl font-serif text-center mb-12 tracking-widest relative z-10 ${stage.coverImage ? 'text-[#F8F6F0]' : 'text-[#33312E]'}`}>{stage.title}</h3>

                    <div className="flex-1 flex flex-col justify-end relative z-10">
                        <p className={`text-sm font-serif leading-loose italic relative pl-6 pr-2 mb-8 ${stage.coverImage ? 'text-[#DCD8CD]' : 'text-[#5C5852]'}`}>
                            <span className={`absolute left-0 top-0 text-3xl font-serif opacity-50 leading-none ${stage.coverImage ? 'text-[#F8F6F0]' : 'text-[#C2BCA8]'}`}>“</span>
                            {stage.quote}
                            <span className={`absolute right-0 bottom-0 text-3xl font-serif opacity-50 leading-none translate-y-4 ${stage.coverImage ? 'text-[#F8F6F0]' : 'text-[#C2BCA8]'}`}>”</span>
                        </p>

                        <button className={`w-full py-4 rounded-sm tracking-widest text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${stage.coverImage ? 'bg-[#F8F6F0] text-[#33312E]' : 'bg-[#33312E] text-[#F8F6F0]'}`}>
                            入卷参悟 →
                        </button>
                    </div>
                    </div>
                </motion.div>
            ))}
        </div>
    </motion.div>
  )
}
