
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { NoteInput } from './components/NoteInput';
import { StudyContent } from './components/StudyContent';
import { Quiz } from './components/Quiz';
import { generateStudyMaterials } from './services/geminiService';
import { StudyCoachResponse } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [studyData, setStudyData] = useState<StudyCoachResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (notes: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await generateStudyMaterials(notes);
      setStudyData(data);
    } catch (err) {
      console.error(err);
      setError("Oops! Something went wrong while analyzing your notes. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <NoteInput onAnalyze={handleAnalyze} isLoading={isLoading} />
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-8 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {error}
        </div>
      )}

      {isLoading && !studyData && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="relative">
             <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl">🎓</span>
             </div>
          </div>
          <p className="text-slate-500 font-medium animate-pulse">Your coach is reading through your notes...</p>
        </div>
      )}

      {studyData && (
        <>
          <StudyContent data={studyData} />
          <Quiz questions={studyData.quiz} />
          
          <div className="mt-12 text-center">
            <button 
              onClick={() => {
                setStudyData(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-slate-500 hover:text-indigo-600 font-medium transition-colors"
            >
              Clear and Start Over
            </button>
          </div>
        </>
      )}

      {!studyData && !isLoading && (
        <div className="text-center py-12 opacity-40">
          <svg className="mx-auto mb-4 h-12 w-12 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-lg">Paste your rough study notes above to get started!</p>
        </div>
      )}
    </Layout>
  );
};

export default App;
