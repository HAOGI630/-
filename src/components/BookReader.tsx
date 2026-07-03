import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StageData } from '../types';
import { bookThemes } from '../data';
import { X, Circle } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

interface Props {
  stage: StageData;
  onClose: () => void;
  renderGame: (id: string) => React.ReactNode;
  getGameTitles: (id: string) => { title: string, subtitle: string };
  index: number;
  onTransitionComplete?: () => void;
  key?: React.Key;
}

export default function BookReader({ stage, onClose, renderGame, getGameTitles, index, onTransitionComplete }: Props) {
    const [currentSheet, setCurrentSheet] = useState(0);
    const [isWhiteFlash, setIsWhiteFlash] = useState(false);
    const [isEntering, setIsEntering] = useState(true);
    const [isAutoFlipping, setIsAutoFlipping] = useState(true);
    
    useEffect(() => {
        let isMounted = true;
        const sequence = async () => {
            // 1. Wait for the book to scale up
            await new Promise(resolve => setTimeout(resolve, 1000));
            if (!isMounted) return;
            
            // 2. Flip the page automatically (fan out multiple sheets)
            setCurrentSheet(5);
            
            // 3. Wait for the page flip animation to almost finish
            await new Promise(resolve => setTimeout(resolve, 1800));
            if (!isMounted) return;
            
            // 4. Trigger white flash
            setIsWhiteFlash(true);
            
            // 5. Wait for flash peak
            await new Promise(resolve => setTimeout(resolve, 800));
            if (!isMounted) return;

            if (onTransitionComplete) {
                onTransitionComplete();
            } else {
                setIsEntering(false); // Enable normal interaction
                setIsAutoFlipping(false);
                setTimeout(() => { if (isMounted) setIsWhiteFlash(false); }, 500);
            }
        };
        sequence();
        return () => { isMounted = false; };
    }, [onTransitionComplete]);

    const totalSheets = 8; // 16 pages
    const theme = bookThemes[index % bookThemes.length];
    const isImageCover = !!stage.coverImage;

    const nextSheet = () => {
        if (!isEntering && currentSheet < totalSheets) setCurrentSheet(s => s + 1);
    };

    const prevSheet = () => {
        if (!isEntering && currentSheet > 0) setCurrentSheet(s => s - 1);
    };

    const generatePageContent = (pageIndex: number) => {
        if (pageIndex === 0) {
            // Front Cover
            return (
                <div 
                    className="absolute inset-0 flex flex-col items-center justify-center p-8 overflow-hidden rounded-r-md border border-black/10"
                    style={{ backgroundColor: isImageCover ? '#f0f0f0' : theme.cover }}
                >
                    {/* Canvas Texture */}
                    <div className="absolute inset-0 opacity-[0.35] pointer-events-none mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
                    
                    {/* Spine Shading & Hinge */}
                    <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/30 via-white/10 to-transparent pointer-events-none z-20"></div>
                    <div className="absolute left-7 top-0 bottom-0 w-[2px] bg-gradient-to-r from-black/20 to-white/20 shadow-[1px_0_2px_rgba(255,255,255,0.3)] pointer-events-none z-20"></div>
                    <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-black/10 pointer-events-none z-20"></div>
                    <div className="absolute left-[34px] top-0 bottom-0 w-[1px] bg-white/10 pointer-events-none z-20"></div>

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

                    <div className="flex-1 flex flex-col justify-end relative z-20 w-full pb-12">
                        <p className={`text-sm md:text-base font-serif leading-loose italic relative pl-10 pr-6 drop-shadow-sm ${isImageCover ? 'text-[#DCD8CD]' : 'text-white/90'}`}>
                            <span className={`absolute left-4 top-0 text-4xl font-serif opacity-40 leading-none ${isImageCover ? 'text-[#F8F6F0]' : 'text-white'}`}>“</span>
                            {stage.quote}
                            <span className={`absolute right-4 bottom-0 text-4xl font-serif opacity-40 leading-none translate-y-4 ${isImageCover ? 'text-[#F8F6F0]' : 'text-white'}`}>”</span>
                        </p>
                    </div>
                </div>
            );
        }
        if (pageIndex === 1) {
            // Inside Front Cover
            return <div className="absolute inset-0 bg-[#EAE6DB] border-l border-black/10 shadow-[inset_-10px_0_20px_rgba(0,0,0,0.05)]" />;
        }
        if (pageIndex === 14) {
            // Game / Interactive Page
            const gameTitles = getGameTitles(stage.id);
            return (
                <div className="absolute inset-0 bg-[#F4F1E9] p-8 md:p-12 flex flex-col justify-center items-center shadow-[inset_10px_0_20px_rgba(0,0,0,0.05)]">
                    <div className="text-center mb-8">
                        <div className="text-[10px] tracking-[0.2em] uppercase opacity-50 mb-2">禅定仪轨 · ZEN RITUAL</div>
                        <h3 className="text-xl font-serif tracking-widest">{gameTitles.title}</h3>
                    </div>
                    <div className="w-full transform scale-75 origin-top">
                        {renderGame(stage.id)}
                    </div>
                    <div className="absolute bottom-6 text-xs text-black/30 font-serif">{pageIndex}</div>
                </div>
            );
        }
        if (pageIndex === 15) {
            // Inside Back Cover
            return <div className="absolute inset-0 bg-[#EAE6DB] border-l border-black/10 shadow-[inset_-10px_0_20px_rgba(0,0,0,0.05)]" />;
        }
        if (pageIndex === 16) {
             // Back Cover
             return (
                 <div 
                     className="absolute inset-0 flex flex-col items-center justify-center p-8 border border-black/20"
                     style={{ backgroundColor: isImageCover ? '#1a1a1a' : theme.cover }}
                 >
                 </div>
             );
        }

        // Standard Text Pages
        return (
            <div className={`absolute inset-0 ${pageIndex % 2 === 0 ? 'bg-[#F4F1E9]' : 'bg-[#EAE6DB]'} p-10 md:p-16 flex flex-col shadow-[inset_10px_0_20px_rgba(0,0,0,0.02)]`}>
                {pageIndex === 2 && (
                    <div className="mt-10">
                        <h1 className="text-4xl font-serif mb-4 tracking-widest">{stage.title}</h1>
                        <h2 className="text-xs font-sans tracking-[0.3em] uppercase opacity-60 mb-12">{stage.subtitle}</h2>
                        <p className="text-lg font-serif leading-loose opacity-90">
                            <span className="text-5xl float-left mr-3 mt-1">{stage.firstLetter}</span>
                            {stage.description}
                        </p>
                    </div>
                )}
                {pageIndex === 3 && (
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <span className="text-4xl font-serif opacity-30">“</span>
                            <p className="text-lg font-serif leading-loose italic opacity-80 px-8">
                                {stage.quote}
                            </p>
                            <span className="text-4xl font-serif opacity-30 relative top-4">”</span>
                        </div>
                    </div>
                )}
                {pageIndex === 4 && (
                     <div className="mt-10">
                        <div className="text-xs tracking-[0.2em] uppercase mb-8 border-b border-black/10 pb-4 opacity-60">参悟进度 (PROGRESS)</div>
                        <ul className="space-y-6">
                            {stage.tasks.map((task, i) => (
                                <li key={i} className="flex items-center text-sm font-serif tracking-widest opacity-80">
                                    <Circle size={12} className="mr-4 opacity-50" />
                                    {task}
                                </li>
                            ))}
                        </ul>
                     </div>
                )}
                
                {/* Page Number */}
                <div className={`absolute bottom-6 font-serif text-xs opacity-40 ${pageIndex % 2 === 0 ? 'right-8' : 'left-8'}`}>
                    {pageIndex}
                </div>
            </div>
        );
    };

    const sheets = Array.from({ length: totalSheets }).map((_, i) => {
        const isFlipped = currentSheet > i;
        const isTurning = currentSheet === i || currentSheet === i + 1; 
        
        return (
            <motion.div
                key={i}
                className="absolute top-0 left-0 w-full h-full origin-left rounded-r-md border border-black/10"
                initial={false}
                animate={{ 
                    rotateY: isFlipped ? -180 : 0,
                    z: isFlipped ? i : (totalSheets - i),
                }}
                transition={{ 
                    duration: isAutoFlipping ? 1.5 : 0.8, 
                    ease: isAutoFlipping ? [0.25, 1, 0.5, 1] : [0.64, 0.04, 0.35, 1],
                    delay: isAutoFlipping && isFlipped ? i * 0.15 : 0
                }}
                style={{ 
                    transformStyle: 'preserve-3d',
                    zIndex: isTurning ? 50 : (isFlipped ? i : totalSheets - i)
                }}
            >
                {/* Front of sheet */}
                <div 
                    className="absolute inset-0 overflow-hidden rounded-r-md"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    {generatePageContent(i * 2)}
                    {/* Inner shadow for spine */}
                    <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
                </div>
                {/* Back of sheet */}
                <div 
                    className="absolute inset-0 overflow-hidden rounded-l-md"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                    {generatePageContent(i * 2 + 1)}
                    {/* Inner shadow for spine */}
                    <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/10 to-transparent pointer-events-none" />
                </div>
            </motion.div>
        );
    });

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center overflow-hidden"
            style={{ perspective: '2500px' }}
        >
            <ParticleBackground />
            
            {/* White flash transition overlay */}
            <div 
                className={`fixed inset-0 z-[200] bg-white pointer-events-none transition-opacity duration-700 ease-in-out ${isWhiteFlash ? 'opacity-100' : 'opacity-0'}`}
            />

            <button 
                onClick={onClose} 
                className="absolute top-8 right-8 z-[120] text-white/50 hover:text-white transition-colors flex items-center gap-2 uppercase tracking-widest text-xs"
            >
                关闭 (Close) <X size={16} />
            </button>
            
            <div className="relative h-[85vh] w-[calc(85vh*0.72)] flex items-center justify-center z-10 pointer-events-none">
                <motion.div 
                    className="relative w-full h-full pointer-events-auto"
                    initial={{ scale: 0.65, opacity: 0 }}
                    animate={{ 
                        scale: 1,
                        opacity: 1,
                        x: currentSheet === 0 ? 0 : '50%',
                        rotateX: currentSheet === 0 ? 5 : 0,
                        rotateY: currentSheet === 0 ? -15 : 0
                    }} 
                    transition={{ duration: 1, ease: [0.64, 0.04, 0.35, 1] }}
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    {/* Book spine thickness (visible when closed) */}
                    <motion.div 
                        className="absolute left-[1px] top-0 bottom-0 w-[40px] origin-left border-y border-black/40"
                        animate={{ opacity: currentSheet === 0 ? 1 : 0 }}
                        style={{ 
                            transform: 'rotateY(-90deg) translateX(-0.5px)',
                            backgroundColor: isImageCover ? '#222' : theme.spine
                        }}
                    >
                         <div className="absolute inset-0 opacity-20 mix-blend-multiply" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'1.5\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }}></div>
                         <div className="w-full h-full opacity-40 shadow-[inset_10px_0_20px_rgba(0,0,0,0.5)]"></div>
                         <div className="absolute top-8 left-0 right-0 h-[2px] bg-[#C2BCA8]/60"></div>
                         <div className="absolute bottom-8 left-0 right-0 h-[2px] bg-[#C2BCA8]/60"></div>
                    </motion.div>

                    {sheets}
                    
                    {/* Back Cover (Bottom-most sheet) */}
                    <motion.div
                        className="absolute top-0 left-0 w-full h-full origin-left rounded-r-md border border-black/20"
                        initial={false}
                        animate={{ 
                            rotateY: 0,
                            z: -1,
                        }}
                        style={{ 
                            transformStyle: 'preserve-3d',
                            zIndex: -1,
                            backgroundColor: isImageCover ? '#1a1a1a' : theme.cover
                        }}
                    >
                        <div className="absolute inset-0 bg-black/40 mix-blend-multiply pointer-events-none rounded-r-md" />
                    </motion.div>
                </motion.div>
            </div>

            {/* Click zones */}
            <div className="absolute inset-0 z-[110] flex pointer-events-none">
                <div className="w-1/2 h-full pointer-events-auto cursor-w-resize" onClick={prevSheet}></div>
                <div className="w-1/2 h-full pointer-events-auto cursor-e-resize" onClick={nextSheet}></div>
            </div>
            
            <div className="absolute bottom-8 text-white/30 text-xs tracking-widest font-sans uppercase">
                点击左右两侧翻页 (Click sides to turn pages)
            </div>
        </motion.div>
    );
}
