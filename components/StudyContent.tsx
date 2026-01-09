
import React from 'react';
import { StudyCoachResponse } from '../types';

interface StudyContentProps {
  data: StudyCoachResponse;
}

export const StudyContent: React.FC<StudyContentProps> = ({ data }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="flex items-center gap-2 mb-4 text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
          <h2 className="text-2xl font-bold">The Simple Version</h2>
        </div>
        <p className="text-slate-700 leading-relaxed text-lg mb-6 italic">
          "{data.explanation}"
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.keyPoints.map((point, idx) => (
            <div key={idx} className="flex items-start gap-3 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                {idx + 1}
              </span>
              <p className="text-slate-700 font-medium">{point}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-inner flex-shrink-0">
          ✨
        </div>
        <p className="text-emerald-800 font-semibold italic">
          {data.motivation}
        </p>
      </section>
    </div>
  );
};
