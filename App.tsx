
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LessonContent from './components/LessonContent';
import WelcomeScreen from './components/WelcomeScreen';
import { type Lesson } from './types';
import { LESSONS } from './constants';

export default function App() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [showWelcome, setShowWelcome] = useState(true);

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    if (showWelcome) {
      setShowWelcome(false);
    }
  };

  const handleBackToMenu = () => {
    setSelectedLesson(null);
    setShowWelcome(true);
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-900 text-slate-200">
      <Sidebar lessons={LESSONS} onSelectLesson={handleSelectLesson} selectedLessonId={selectedLesson?.id} onBackToMenu={handleBackToMenu} />
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
        {showWelcome && <WelcomeScreen onStart={() => handleSelectLesson(LESSONS[0])} />}
        {!showWelcome && selectedLesson && <LessonContent lesson={selectedLesson} />}
      </main>
    </div>
  );
}
