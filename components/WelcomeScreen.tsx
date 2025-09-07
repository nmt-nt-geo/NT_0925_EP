
import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
        <div className="w-24 h-24 bg-indigo-500 rounded-2xl flex items-center justify-center mb-6 rotate-[-15deg]">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Willkommen beim Physik-Tutor</h1>
      <p className="max-w-2xl text-lg text-slate-300 mb-8">
        Bereite dich auf deine Prüfung vor, indem du die Konzepte von Arbeit, Energie und Leistung meisterst. Wähle links ein Thema aus oder starte direkt mit der ersten Lektion.
      </p>
      <button 
        onClick={onStart} 
        className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg text-lg hover:bg-indigo-500 transition-transform hover:scale-105"
      >
        Lektion 1: Arbeit beginnen
      </button>
    </div>
  );
};

export default WelcomeScreen;
