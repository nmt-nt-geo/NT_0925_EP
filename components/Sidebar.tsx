
import React from 'react';
import { type Lesson } from '../types';

interface SidebarProps {
  lessons: Lesson[];
  selectedLessonId: string | undefined;
  onSelectLesson: (lesson: Lesson) => void;
  onBackToMenu: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ lessons, selectedLessonId, onSelectLesson, onBackToMenu }) => {
  return (
    <aside className="w-full md:w-72 bg-slate-800/50 border-b md:border-b-0 md:border-r border-slate-700 p-4 shrink-0">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        </div>
        <h1 className="text-xl font-bold text-white">Physik-Tutor</h1>
      </div>
      <nav className="flex flex-row md:flex-col gap-2">
         <button 
            onClick={onBackToMenu}
            className={`w-full text-left flex items-center gap-3 p-3 rounded-lg transition-colors text-slate-300 hover:bg-slate-700 hover:text-white ${!selectedLessonId ? 'bg-slate-700 text-white' : ''}`}
        >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
           <span className="font-medium">Übersicht</span>
        </button>
        {lessons.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => onSelectLesson(lesson)}
            className={`w-full text-left flex items-center gap-3 p-3 rounded-lg transition-colors text-slate-300 hover:bg-slate-700 hover:text-white ${selectedLessonId === lesson.id ? 'bg-slate-700 text-white' : ''}`}
          >
            <lesson.Icon className="w-5 h-5 shrink-0" />
            <span className="font-medium">{lesson.title}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
