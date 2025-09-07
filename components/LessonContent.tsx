import React from 'react';
import { type Lesson } from '../types';
import Quiz from './Quiz';

interface LessonContentProps {
  lesson: Lesson;
}

const LessonContent: React.FC<LessonContentProps> = ({ lesson }) => {
  return (
    <div className="space-y-12 animate-fade-in">
      <header className="space-y-2">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
            <lesson.Icon className="w-7 h-7 text-indigo-400"/>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">{lesson.title}</h2>
            <p className="text-lg text-slate-400">{lesson.subtitle}</p>
          </div>
        </div>
      </header>
      
      <section>
        <p className="text-lg leading-relaxed text-slate-300 bg-slate-800/50 p-6 rounded-lg border border-slate-700">
          {lesson.introduction}
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold mb-4 text-indigo-400">Kernkonzepte</h3>
        <div className="space-y-6">
          {lesson.coreConcepts.map((concept, index) => (
            <div key={index} className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-3">
              <h4 className="text-lg font-bold text-white">{concept.concept}</h4>
              <p className="text-slate-300 whitespace-pre-line">{concept.explanation}</p>
              {concept.formula && (
                <p className="font-mono text-center text-indigo-300 bg-slate-900 px-4 py-2 rounded-md mt-4">
                  {concept.formula}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
      
      <section>
        <h3 className="text-2xl font-semibold mb-4 text-indigo-400">Beispiele aus der Praxis</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {lesson.examples.map((example, index) => (
            <div key={index} className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 flex flex-col">
              <div className="w-full h-52 bg-slate-900/70 flex items-center justify-center p-4 relative overflow-hidden text-slate-300">
                <example.diagram />
              </div>
              <div className="p-6 flex-grow">
                <h4 className="text-lg font-bold text-white mb-2">{example.title}</h4>
                <p className="text-slate-300">{example.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {lesson.knowledgeChecks && lesson.knowledgeChecks.length > 0 && (
        <section>
            <h3 className="text-2xl font-semibold mb-4 text-indigo-400">Wissens-Check</h3>
            <Quiz questions={lesson.knowledgeChecks} />
        </section>
      )}

      <section className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6 rounded-lg text-center">
        <h3 className="text-xl font-bold text-white mb-2">💡 Kernaussage</h3>
        <p className="text-lg text-white/90">{lesson.keyTakeaway}</p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold mb-4 text-indigo-400">Abschlusstest</h3>
        <Quiz questions={lesson.quiz} />
      </section>
    </div>
  );
};

export default LessonContent;