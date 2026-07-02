/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import StartScreen from './components/StartScreen';
import MainMenu from './components/MainMenu';
import BookLayout from './components/BookLayout';
import SamanaGame from './components/SamanaGame';
import AnimismGame from './components/AnimismGame';
import RiverGame from './components/RiverGame';
import { stages } from './data';
import { AnimatePresence } from 'framer-motion';

export default function App() {
  const [view, setView] = useState<'start' | 'menu' | 'stage'>('start');
  const [currentStageId, setCurrentStageId] = useState<string | null>(null);

  const currentStage = stages.find(s => s.id === currentStageId);

  const handleStart = () => setView('menu');
  const handleSelectStage = (id: string) => {
      setCurrentStageId(id);
      setView('stage');
  };
  const handleBack = () => {
      setCurrentStageId(null);
      setView('menu');
  }

  const renderGame = () => {
    switch (currentStageId) {
      case 'samana': return <SamanaGame />;
      case 'animism': return <AnimismGame />;
      case 'river': return <RiverGame />;
      case 'worldly': return (
          <div className="flex flex-col items-center justify-center w-full">
              <p className="text-sm text-[#8A867D] leading-loose max-w-sm tracking-wide text-center">
                  在俗世的沉浮中，他尝尽了欲望的甜美与苦涩。<br/><br/>
                  (此关卡为剧情过渡，请在心中默默冥想)
              </p>
          </div>
      );
      default: return null;
    }
  };

  const getGameTitles = () => {
      switch (currentStageId) {
          case 'samana': return { title: '觉醒执念卡', subtitle: 'Samana Code' };
          case 'animism': return { title: '灵光折射轨', subtitle: 'Golden Paths' };
          case 'worldly': return { title: '红尘百态镜', subtitle: 'Worldly Reflections' };
          case 'river': return { title: '时空梵音谱', subtitle: 'Harmonize the River' };
          default: return { title: '', subtitle: '' };
      }
  }

  return (
    <div className="min-h-screen bg-minnan selection:bg-[#EAE6DB] selection:text-[#2C2A28]">
      <AnimatePresence mode="wait">
        {view === 'start' && (
            <StartScreen key="start" onStart={handleStart} />
        )}
        
        {view === 'menu' && (
          <MainMenu key="menu" onSelectStage={handleSelectStage} />
        )}

        {view === 'stage' && currentStage && (
            <div key="stage" className="min-h-screen flex items-center justify-center p-4 md:p-8 relative">
                {/* Background when in book mode */}
                <div className="absolute inset-0 bg-[#33312E] opacity-90 z-0"></div>
                <div className="z-10 w-full flex justify-center">
                    <BookLayout 
                        stage={currentStage} 
                        onBack={handleBack}
                        gameTitle={getGameTitles().title}
                        gameSubtitle={getGameTitles().subtitle}
                    >
                        {renderGame()}
                    </BookLayout>
                </div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
}
