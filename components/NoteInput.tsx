
import React, { useState } from 'react';

interface NoteInputProps {
  onAnalyze: (notes: string) => void;
  isLoading: boolean;
}

export const NoteInput: React.FC<NoteInputProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim().length < 20) {
      alert("Please enter a bit more content for a better analysis!");
      return;
    }
    onAnalyze(text);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
      <h2 className="text-xl font-semibold mb-4 text-slate-800">Paste Your Notes</h2>
      <textarea
        className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none outline-none text-slate-700"
        placeholder="E.g., Photosynthesis is the process by which green plants use sunlight to synthesize nutrients..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isLoading}
      />
      <div className="mt-4 flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={isLoading || !text.trim()}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold py-3 px-8 rounded-xl shadow-md transition-all flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Thinking...
            </>
          ) : (
            'Teach Me!'
          )}
        </button>
      </div>
    </div>
  );
};
