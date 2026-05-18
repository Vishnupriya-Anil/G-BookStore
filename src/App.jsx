import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GenresSidebar from './components/GenresSidebar'; // 💡 FIXED: Added this missing import
import BookGrid from './components/BookGrid';
import CartDrawer from './components/CartDrawer';

const BOOKS = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 14.99, genre: "Fiction", cover: "📘" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", price: 12.99, genre: "Fiction", cover: "📗" },
  { id: 3, title: "Sapiens", author: "Yuval Noah Harari", price: 21.99, genre: "History", cover: "📙" },
  { id: 4, title: "A Brief History of Time", author: "Stephen Hawking", price: 18.99, genre: "Science", cover: "📕" },
  { id: 5, title: "Dune", author: "Frank Herbert", price: 15.99, genre: "Sci-Fi", cover: "📓" },
  { id: 6, title: "Educated", author: "Tara Westover", price: 16.50, genre: "Biography", cover: "📔" },
];

const GENRES = ["All", "Fiction", "History", "Science", "Sci-Fi", "Biography"];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredBooks = useMemo(() => {
    return BOOKS.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            book.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === "All" || book.genre === selectedGenre;
      return matchesSearch && matchesGenre;
    });
  }, [searchTerm, selectedGenre]);

  const addToCart = (book) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === book.id);
      if (exists) return prev.map(item => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id !== id) return item;
      const newQty = item.quantity + delta;
      return newQty > 0 ? { ...item, quantity: newQty } : item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-amber-50/40 text-stone-800 font-sans flex flex-col">
      <Header cartItemCount={cartItemCount} onCartOpen={() => setIsCartOpen(true)} />
      <Hero searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      <main className="max-w-6xl mx-auto px-4 py-8 flex-1 w-full grid grid-cols-1 md:grid-cols-4 gap-8">
        <GenresSidebar genres={GENRES} selectedGenre={selectedGenre} onSelectGenre={setSelectedGenre} />
        <BookGrid books={filteredBooks} selectedGenre={selectedGenre} onAddToCart={addToCart} />
      </main>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        cartItemCount={cartItemCount}
        cartTotal={cartTotal}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      <footer className="bg-stone-900 text-stone-400 py-6 text-center text-xs mt-12">
        <p>© 2026 Chapter & Verse Bookstore. Modular React Setup.</p>
      </footer>
    </div>
  );
}