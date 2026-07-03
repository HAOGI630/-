/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import StartScreen from './components/StartScreen';
import BookLayout from './components/BookLayout';
import SamanaGame from './components/SamanaGame';
import AnimismGame from './components/AnimismGame';
import RiverGame from './components/RiverGame';
import { stages } from './data';
import { AnimatePresence, motion } from 'framer-motion';

export default function App() {
  const [view, setView] = useState<'start' | 'menu' | 'stage' | 'black'>('start');
  const [currentStageId, setCurrentStageId] = useState<string | null>(null);

  const currentStage = stages.find(s => s.id === currentStageId);

  const handleStart = () => {
      setCurrentStageId(stages[0].id);
      setView('stage');
  };
  const handleBack = () => {
      setCurrentStageId(null);
      setView('start');
  }

  const renderGame = (id: string) => {
    switch (id) {
      case 'samana': return <SamanaGame />;
      case 'animism': return <AnimismGame />;
      case 'river': return <RiverGame />;
      case 'worldly': return (
          <div className="flex flex-col items-center justify-center w-full">
              <p className="text-sm text-current leading-loose max-w-sm tracking-wide text-center opacity-80">
                  在俗世的沉浮中，他尝尽了欲望的甜美与苦涩。<br/><br/>
                  (此关卡为剧情过渡，请在心中默默冥想)
              </p>
          </div>
      );
      case 'heritage': return (
          <div className="flex flex-col items-center justify-center w-full">
              <p className="text-sm text-current leading-loose max-w-sm tracking-wide text-center opacity-80">
                  岁月长河里，番仔楼静静矗立，诉说着先辈的故事。<br/><br/>
                  (用心去倾听，传承不息的精神)
              </p>
          </div>
      );
      default: return null;
    }
  };

  const getGameTitles = (id: string) => {
      switch (id) {
          case 'samana': return { title: '觉醒执念卡', subtitle: 'Samana Code' };
          case 'animism': return { title: '灵光折射轨', subtitle: 'Golden Paths' };
          case 'worldly': return { title: '红尘百态镜', subtitle: 'Worldly Reflections' };
          case 'river': return { title: '时空梵音谱', subtitle: 'Harmonize the River' };
          case 'heritage': return { title: '岁月回音壁', subtitle: 'Echoes of Heritage' };
          default: return { title: '', subtitle: '' };
      }
  }

  return (
    <div className="min-h-screen bg-[#111] selection:bg-[#EAE6DB] selection:text-[#2C2A28]">
      <AnimatePresence mode="wait">
        {view === 'start' && (
            <StartScreen key="start" onStart={handleStart} />
        )}

        {view === 'stage' && currentStageId && (
            <motion.div 
                key="stage" 
                className="min-h-screen w-full relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
            >
                <BookLayout 
                    initialStageId={currentStageId} 
                    onBack={handleBack}
                    renderGame={renderGame}
                    getGameTitles={getGameTitles}
                    onBookTransitionComplete={() => setView('black')}
                />
            </motion.div>
        )}

        {view === 'black' && (
            <motion.div 
                key="black"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="fixed inset-0 bg-black z-50"
            />
        )}
      </AnimatePresence>
    </div>
  );
}
