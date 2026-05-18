import React from 'react';

export default function Hero({ searchTerm, onSearchChange }) {
  return (
    <section className="bg-gradient-to-r from-amber-900 to-stone-900 text-amber-50 py-12 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Find Your Next Great Adventure</h2>
      <div className="max-w-md mx-auto relative mt-6">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-4 pr-10 py-3 rounded-lg border-none text-stone-900 shadow focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <span className="absolute right-3 top-3.5 text-stone-400">🔍</span>
      </div>
    </section>
  );
}