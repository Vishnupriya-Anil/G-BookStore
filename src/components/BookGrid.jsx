import React from 'react';

export default function BookGrid({ books, selectedGenre, onAddToCart }) {
  return (
    <section className="md:col-span-3">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-serif font-bold text-xl text-amber-950">{selectedGenre} Books</h3>
        <p className="text-sm text-stone-500">{books.length} results found</p>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-stone-300">
          <p className="text-stone-500">No books found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map(book => (
            <div key={book.id} className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-40 bg-stone-100 rounded-lg flex items-center justify-center text-6xl mb-4 shadow-inner">
                  {book.cover}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-1 rounded">
                  {book.genre}
                </span>
                <h4 className="font-serif font-bold text-lg text-stone-900 mt-2 line-clamp-1">{book.title}</h4>
                <p className="text-sm text-stone-600 mb-4">by {book.author}</p>
              </div>
              
              <div className="flex justify-between items-center pt-2 border-t border-stone-100">
                <span className="font-bold text-stone-900 text-lg">${book.price.toFixed(2)}</span>
                <button
                  onClick={() => onAddToCart(book)}
                  className="px-3 py-1.5 bg-stone-900 hover:bg-amber-800 text-white rounded-md text-sm font-medium transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}