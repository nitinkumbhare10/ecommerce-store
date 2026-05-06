import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const idx = state.cart.findIndex(item => item.id === action.payload.id);
      if (idx > -1) {
        const updated = [...state.cart];
        updated[idx].quantity += 1;
        return { ...state, cart: updated };
      }
      return { ...state, cart: [...state.cart, { ...action.payload, quantity: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.id !== action.payload) };

    case 'UPDATE_QTY':
      return {
        ...state,
        cart: state.cart.map(i =>
          i.id === action.payload.id
            ? { ...i, quantity: Math.max(1, action.payload.quantity) }
            : i
        )
      };

    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.some(i => i.id === action.payload.id);
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter(i => i.id !== action.payload.id)
          : [...state.wishlist, action.payload]
      };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'SET_THEME':
      return { ...state, theme: action.payload };

    default:
      return state;
  }
}

const saved = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
};

const initialState = {
  cart: saved('cart', []),
  wishlist: saved('wishlist', []),
  theme: localStorage.getItem('theme') || 'light'
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(state.cart)); }, [state.cart]);
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(state.wishlist)); }, [state.wishlist]);
  useEffect(() => {
    localStorage.setItem('theme', state.theme);
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  const addToCart = (product) => dispatch({ type: 'ADD_TO_CART', payload: product });
  const removeFromCart = (id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  const updateQty = (id, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } });
  const toggleWishlist = (product) => dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const toggleTheme = () => dispatch({ type: 'SET_THEME', payload: state.theme === 'light' ? 'dark' : 'light' });

  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const cartCount = state.cart.reduce((n, i) => n + i.quantity, 0);

  return (
    <CartContext.Provider value={{
      ...state, addToCart, removeFromCart, updateQty,
      toggleWishlist, clearCart, toggleTheme, cartTotal, cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
