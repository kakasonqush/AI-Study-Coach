
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizProps {
  questions: QuizQuestion[];
}

export const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [revealed, setRevealed] = useState<number[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});

  const toggleReveal = (idx: number) => {
    if (revealed.includes(idx)) {
      setRevealed(revealed.filter(i => i !== idx));
    } else {
      setRevealed([...revealed, idx]);
    }
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="flex items-center gap-2 text-slate-800 mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
        <h2 className="text-2xl font-bold">Check Your Knowledge</h2>
      </div>
      
      {questions.map((q, idx) => (
        <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 bg-indigo-50 px-2 py-1 rounded">
                Question {idx + 1} • {q.type.replace('-', ' ')}
              </span>
            </div>
            <p className="text-slate-800 font-semibold text-lg mb-6">{q.question}</p>
            
            {q.type === 'multiple-choice' && q.options && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {q.options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => setUserAnswers(prev => ({...prev, [idx]: opt}))}
                    className={`p-3 text-left rounded-xl border transition-all ${
                      userAnswers[idx] === opt 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-medium' 
                        : 'border-slate-200 hover:border-indigo-300 text-slate-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {q.type === 'short-answer' && (
              <input 
                type="text"
                placeholder="Type your answer here..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl mb-6 outline-none focus:ring-2 focus:ring-indigo-500"
                value={userAnswers[idx] || ''}
                onChange={(e) => setUserAnswers(prev => ({...prev, [idx]: e.target.value}))}
              />
            )}

            <button
              onClick={() => toggleReveal(idx)}
              className="text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-1 text-sm transition-colors"
            >
              {revealed.includes(idx) ? 'Hide Answer' : 'Show Answer'}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${revealed.includes(idx) ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
            </button>
          </div>

          {revealed.includes(idx) && (
            <div className="bg-indigo-600 text-white p-6 animate-in slide-in-from-top duration-300">
              <p className="font-bold mb-1">Correct Answer:</p>
              <p className="text-indigo-50 mb-3">{q.answer}</p>
              <hr className="border-indigo-500 mb-3" />
              <p className="text-sm text-indigo-100">{q.explanation}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
