import React, { useState } from 'react';

export default function RiverGame() {
    const [amplitude, setAmplitude] = useState(15);
    const [frequency, setFrequency] = useState(2);

    // Target wave constants
    const targetAmplitude = 25;
    const targetFrequency = 3;

    // Calculate match percentage roughly
    const ampDiff = Math.abs(amplitude - targetAmplitude);
    const freqDiff = Math.abs(frequency - targetFrequency) * 10;
    const matchScore = Math.max(0, 100 - (ampDiff + freqDiff));

    const generatePath = (amp: number, freq: number, phaseShift: number = 0) => {
        let path = `M 0 50 `;
        for (let x = 0; x <= 100; x++) {
            const y = 50 + Math.sin(x * freq * 0.1 + phaseShift) * amp;
            path += `L ${x} ${y} `;
        }
        return path;
    };

    return (
        <div className="w-full flex flex-col items-center">
             <p className="text-xs text-[#8A867D] mb-12 tracking-widest text-center max-w-sm leading-loose">
                调节下方的滑块，使你的意识波动与河水的永恒之歌（灰色）重合。万物归一，即是“唵”。
            </p>

            <div className="w-full max-w-md bg-white rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-[#EBE6D9] p-8 mb-8 relative overflow-hidden">
                <div className="w-full h-32 flex items-center justify-center opacity-80 relative">
                    <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                        {/* Target Wave */}
                        <path 
                            d={generatePath(targetAmplitude, targetFrequency, Math.PI / 4)} 
                            fill="transparent" 
                            stroke="#DCD8CD" 
                            strokeWidth="1.5" 
                        />
                        {/* User Wave */}
                        <path 
                            d={generatePath(amplitude, frequency, Math.PI / 4)} 
                            fill="transparent" 
                            stroke="#33312E" 
                            strokeWidth="1.5" 
                            className="transition-all duration-300 ease-out" 
                        />
                    </svg>
                </div>

                <div className="absolute top-4 right-6 text-xs font-mono tracking-widest text-[#8A867D]">
                    重合度: <span className={matchScore > 90 ? "text-[#6B7A6C] font-bold" : ""}>{Math.round(matchScore)}%</span>
                </div>
            </div>

            <div className="w-full max-w-sm bg-[#2A2C2B] rounded-xl p-8 flex flex-col gap-8 shadow-inner">
                 <div className="flex items-center gap-6">
                     <span className="text-[10px] tracking-widest text-[#8A867D] w-12">振幅<br/><span className="font-mono opacity-50">AMP</span></span>
                     <input 
                        type="range" min="5" max="40" 
                        value={amplitude} 
                        onChange={(e) => setAmplitude(Number(e.target.value))} 
                        className="flex-1 h-px bg-[#4A4845] appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer" 
                    />
                 </div>
                 <div className="flex items-center gap-6">
                     <span className="text-[10px] tracking-widest text-[#8A867D] w-12">频率<br/><span className="font-mono opacity-50">FREQ</span></span>
                     <input 
                        type="range" min="0.5" max="5" step="0.1" 
                        value={frequency} 
                        onChange={(e) => setFrequency(Number(e.target.value))} 
                        className="flex-1 h-px bg-[#4A4845] appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer" 
                    />
                 </div>
            </div>
        </div>
    )
}
