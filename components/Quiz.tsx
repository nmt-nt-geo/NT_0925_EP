
import React, { useState } from 'react';
import { type QuizQuestion } from '../types';
import CheckIcon from './icons/CheckIcon';
import XIcon from './icons/XIcon';

interface QuizProps {
  questions: QuizQuestion[];
}

const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const handleAnswerSelect = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    if (answer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };
  
  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-500/80 text-white';
    }
    if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
      return 'bg-red-500/80 text-white';
    }
    return 'bg-slate-700 text-slate-400 cursor-not-allowed';
  };

  if (showResults) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-slate-800 p-8 rounded-lg border border-slate-700 text-center">
        <h3 className="text-2xl font-bold text-white">Quiz abgeschlossen!</h3>
        <p className="text-slate-300 mt-2">Du hast {score} von {questions.length} Fragen richtig beantwortet.</p>
        <div className="w-full bg-slate-700 rounded-full h-4 mt-6">
          <div className="bg-indigo-500 h-4 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
        <p className="text-xl font-bold mt-2 text-indigo-400">{percentage}%</p>
        <button onClick={handleRestart} className="mt-8 bg-indigo-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-indigo-500 transition-colors">
          Nochmal versuchen
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 p-6 md:p-8 rounded-lg border border-slate-700">
      <p className="text-sm font-medium text-indigo-400">Frage {currentQuestionIndex + 1} von {questions.length}</p>
      <h4 className="text-xl font-semibold text-white mt-2 mb-6">{currentQuestion.question}</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(option)}
            disabled={isAnswered}
            className={`p-4 rounded-lg text-left font-medium transition-colors ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
      {isAnswered && (
        <div className={`mt-6 p-4 rounded-lg animate-fade-in ${isCorrect ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'} border`}>
          <div className="flex items-center gap-3">
             {isCorrect ? <CheckIcon className="w-6 h-6 text-green-400" /> : <XIcon className="w-6 h-6 text-red-400" />}
             <h5 className="text-lg font-bold">{isCorrect ? 'Richtig!' : 'Leider Falsch'}</h5>
          </div>
          <p className="mt-2 text-slate-300">{currentQuestion.explanation}</p>
          <button onClick={handleNextQuestion} className="mt-4 bg-indigo-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-indigo-500 transition-colors">
            {currentQuestionIndex < questions.length - 1 ? 'Nächste Frage' : 'Ergebnis anzeigen'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
