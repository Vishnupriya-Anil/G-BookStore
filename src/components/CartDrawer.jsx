import React from 'react';

export default function CartDrawer({ isOpen, onClose, cart, cartItemCount, cartTotal, onUpdateQuantity, onRemove }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs z-50 flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        
        {/* Cart Header */}
        <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
          <h3 className="font-serif font-bold text-xl text-amber-950">Your Cart ({cartItemCount})</h3>
          <button onClick={onClose} className="p-1 hover:bg-stone-200 rounded-full text-stone-500">✕</button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 text-stone-400">
              <p className="text-4xl mb-2">🛒</p>
              <p>Your shopping cart is empty.</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-3 border border-stone-100 rounded-lg shadow-xs">
                <div className="text-3xl p-2 bg-stone-50 rounded flex items-center justify-center">{item.cover}</div>
                <div className="flex-1">
                  <h4 className="font-medium text-stone-900 text-sm line-clamp-1">{item.title}</h4>
                  <p className="text-xs text-stone-500">${item.price.toFixed(2)} each</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-6 h-6 bg-stone-100 rounded flex items-center justify-center text-xs hover:bg-stone-200">-</button>
                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-6 h-6 bg-stone-100 rounded flex items-center justify-center text-xs hover:bg-stone-200">+</button>
                  </div>
                </div>
                <div className="flex flex-col justify-between items-end">
                  <span className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                  <button onClick={() => onRemove(item.id)} className="text-xs text-red-500 hover:underline">Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-stone-200 bg-stone-50">
            <div className="flex justify-between font-bold text-lg text-stone-900 mb-4">
              <span>Total Due:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => alert('Thank you for your order!')}
              className="w-full bg-amber-800 hover:bg-amber-900 text-white font-medium py-3 rounded-lg shadow-sm transition-colors text-center"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}