import React from 'react';

export default function Header({ cartItemCount, onCartOpen }) {
  return (
    <header className="sticky top-0 bg-white border-b border-stone-200 z-10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-3xl">📚</span>
          <h1 className="text-2xl font-serif font-bold text-amber-950 tracking-tight">Chapter & Verse</h1>
        </div>
        
        <button 
          onClick={onCartOpen}
          className="relative p-2 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-stone-700">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-700 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold animate-pulse">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}