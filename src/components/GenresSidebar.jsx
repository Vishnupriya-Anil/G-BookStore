import React from 'react';

export default function GenresSidebar({ genres, selectedGenre, onSelectGenre }) {
  return (
    <aside className="md:col-span-1">
      <h3 className="font-serif font-bold text-lg text-amber-950 mb-3 pb-2 border-b border-stone-200">Genres</h3>
      <div className="flex flex-wrap md:flex-col gap-2">
        {genres.map(genre => (
          <button
            key={genre}
            onClick={() => onSelectGenre(genre)}
            className={`px-3 py-2 rounded-md text-left text-sm font-medium transition-all ${
              selectedGenre === genre 
                ? 'bg-amber-800 text-white shadow-sm' 
                : 'bg-white hover:bg-stone-100 text-stone-600 border border-stone-200'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
    </aside>
  );
}