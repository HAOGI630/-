import React, { useEffect, useRef, useState } from 'react';
import { StageData } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Circle } from 'lucide-react';
import { stages, bookThemes } from '../data';
import BookReader from './BookReader';

interface Props {
  initialStageId: string;
  onBack: () => void;
  renderGame: (id: string) => React.ReactNode;
  getGameTitles: (id: string) => { title: string, subtitle: string };
  onBookTransitionComplete?: () => void;
}

export default function BookLayout({ initialStageId, onBack, renderGame, getGameTitles, onBookTransitionComplete }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [readingStageId, setReadingStageId] = useState<string | null>(null);

  useEffect(() => {
    // Small delay to ensure rendering is complete before scrolling
    const timer = setTimeout(() => {
        const element = document.getElementById(`book-section-${initialStageId}`);
        if (element && containerRef.current) {
          element.scrollIntoView({ behavior: 'instant' });
        }
    }, 50);
    return () => clearTimeout(timer);
  }, [initialStageId]);

  return (
    <>
    <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        ref={containerRef} 
        className="fixed inset-0 w-full h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory hide-scrollbar z-40 bg-[#F4F1E9]"
    >
      
      {/* Return to Shelf Button (Fixed) */}
      <button 
        onClick={onBack}
        className="fixed top-8 left-8 z-50 flex items-center text-xs tracking-widest text-black/50 hover:text-black transition-colors uppercase bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full font-bold shadow-sm"
      >
        <ArrowLeft size={14} className="mr-3" /> 返回书架 (Return to Shelf)
      </button>

      {stages.map((stage, index) => {
        const theme = bookThemes[index % bookThemes.length];
        const isImageCover = !!stage.coverImage;
        const gameTitles = getGameTitles(stage.id);

        return (
          <section 
            key={stage.id} 
            id={`book-section-${stage.id}`}
            className="w-full min-h-screen snap-start flex relative transition-colors duration-1000"
            style={{ backgroundColor: theme.bg, color: theme.text }}
          >
            
            {/* Left side: Sticky Book Cover */}
            <div className="w-[45%] h-screen sticky top-0 flex items-center justify-center">
              <div 
                  className="relative w-[280px] h-[420px] md:w-[360px] md:h-[540px] cursor-pointer group hover:scale-105 transition-transform duration-500 rounded-r-lg rounded-l-sm shadow-[15px_15px_35px_rgba(0,0,0,0.3)] overflow-hidden border border-black/10"
                  onClick={() => setReadingStageId(stage.id)}
                  style={{ 
                      backgroundColor: isImageCover ? '#f0f0f0' : theme.cover
                  }}
              >
                  {/* Canvas Texture */}
                  <div className="absolute inset-0 opacity-[0.35] pointer-events-none mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
                  
                  {/* Spine Shading & Hinge */}
                  <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/30 via-white/10 to-transparent pointer-events-none z-20"></div>
                  <div className="absolute left-7 top-0 bottom-0 w-[2px] bg-gradient-to-r from-black/20 to-white/20 shadow-[1px_0_2px_rgba(255,255,255,0.3)] pointer-events-none z-20"></div>
                  <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-black/10 pointer-events-none z-20"></div>
                  <div className="absolute left-[34px] top-0 bottom-0 w-[1px] bg-white/10 pointer-events-none z-20"></div>

                  {/* Top / Right page edge illusion (very thin) */}
                  <div className="absolute inset-0 border-t border-r border-white/40 rounded-r-lg rounded-l-sm pointer-events-none z-30 mix-blend-overlay"></div>
                  <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-l from-[#e8e4d9] to-transparent pointer-events-none z-10"></div>
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-b from-[#e8e4d9] to-transparent pointer-events-none z-10"></div>

                  {/* Main Cover Content */}
                  <div className="absolute inset-0 flex flex-col z-10">
                      {isImageCover && (
                          <div 
                              className="absolute inset-0 bg-cover bg-center opacity-85 mix-blend-multiply"
                              style={{ backgroundImage: `url(${stage.coverImage})`, filter: 'sepia(30%) contrast(110%) grayscale(20%)' }}
                          >
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20"></div>
                          </div>
                      )}
                      
                      <div className="text-center mb-10 relative z-20 mt-12">
                          <span className={`text-[10px] tracking-[0.2em] uppercase border px-4 py-1.5 rounded-full backdrop-blur-sm shadow-sm font-semibold ${isImageCover ? 'text-[#F8F6F0] border-[#F8F6F0]/40 bg-black/30' : 'text-white border-white/40 bg-white/10'}`}>{stage.chapter}</span>
                      </div>

                      <h3 className={`text-4xl md:text-5xl font-serif text-center mb-10 tracking-widest relative z-20 drop-shadow-md ${isImageCover ? 'text-[#F8F6F0]' : 'text-white'}`}>{stage.title}</h3>

                      <div className="flex-1 flex flex-col justify-end relative z-20">
                          <p className={`text-sm md:text-base font-serif leading-loose italic relative pl-10 pr-6 mb-12 drop-shadow-sm ${isImageCover ? 'text-[#DCD8CD]' : 'text-white/90'}`}>
                              <span className={`absolute left-4 top-0 text-4xl font-serif opacity-40 leading-none ${isImageCover ? 'text-[#F8F6F0]' : 'text-white'}`}>“</span>
                              {stage.quote}
                              <span className={`absolute right-4 bottom-0 text-4xl font-serif opacity-40 leading-none translate-y-4 ${isImageCover ? 'text-[#F8F6F0]' : 'text-white'}`}>”</span>
                          </p>
                      </div>

                      <div className="absolute bottom-8 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                          <span className="text-xs tracking-[0.2em] uppercase bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur-md">点击翻阅 (Click to Read)</span>
                      </div>
                  </div>
              </div>
            </div>

            {/* Right side: Scrolling Content */}
            <div className="w-[55%] flex flex-col justify-center py-32 pr-12 md:pr-24 pl-8 min-h-screen">
                
                <h1 className="text-5xl md:text-7xl font-serif mb-6 tracking-widest leading-tight">{stage.title}</h1>
                
                <div className="mb-16 opacity-70">
                  <h2 className="text-sm md:text-base font-sans tracking-[0.3em] uppercase">Author: {stage.chapter} - {stage.subtitle}</h2>
                </div>

                <div className="w-full max-w-2xl mb-24">
                    <p className="text-xl md:text-2xl font-serif leading-loose tracking-wide opacity-90">
                        <span className="text-6xl md:text-7xl font-serif opacity-100 float-left mr-4 leading-[0.8] mt-2">{stage.firstLetter}</span>
                        {stage.description}
                    </p>
                </div>

                {/* Minigame or interactive section injected here */}
                {renderGame(stage.id) && (
                    <div className="w-full max-w-2xl bg-black/5 p-8 md:p-12 border border-black/10 rounded-sm mb-24 shadow-sm">
                       <div className="mb-12">
                            <div className="text-[10px] md:text-xs tracking-[0.2em] uppercase opacity-50 mb-3 font-sans">禅定仪轨 · ZEN RITUAL</div>
                            <h3 className="text-2xl md:text-3xl font-serif tracking-widest">{gameTitles.title} <span className="text-base font-sans opacity-70 ml-2">({gameTitles.subtitle})</span></h3>
                        </div>
                        {renderGame(stage.id)}
                    </div>
                )}

                <div className="w-full max-w-2xl mt-auto">
                     <div className="text-[10px] md:text-xs font-sans tracking-[0.2em] uppercase mb-8 border-b border-black/10 pb-4 opacity-60">参悟进度 (PROGRESS)</div>
                     <ul className="space-y-6">
                         {stage.tasks.map((task, i) => (
                             <li key={i} className="flex items-center text-sm md:text-base font-serif tracking-widest opacity-80">
                                 <Circle size={16} className="mr-6 opacity-50" />
                                 {task}
                             </li>
                         ))}
                     </ul>
                </div>
            </div>

          </section>
        );
      })}
    </motion.div>

    <AnimatePresence>
        {readingStageId && (
            <BookReader 
                key="reader"
                stage={stages.find(s => s.id === readingStageId)!}
                index={stages.findIndex(s => s.id === readingStageId)}
                onClose={() => setReadingStageId(null)}
                renderGame={renderGame}
                getGameTitles={getGameTitles}
                onTransitionComplete={onBookTransitionComplete}
            />
        )}
    </AnimatePresence>
    </>
  );
}
