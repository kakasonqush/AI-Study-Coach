
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      <header className="w-full bg-indigo-600 text-white py-8 px-4 shadow-lg mb-8">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="p-3 bg-white/20 rounded-xl">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Study Coach</h1>
            <p className="text-indigo-100 opacity-90">Transforming your notes into knowledge.</p>
          </div>
        </div>
      </header>
      <main className="w-full max-w-4xl px-4 pb-20">
        {children}
      </main>
    </div>
  );
};
