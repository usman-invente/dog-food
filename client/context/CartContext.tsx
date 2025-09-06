import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import type { Product } from "@shared/api";

export interface CartItem {
  id: string; // product id
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

interface CartContextValue extends CartState {
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "doggo_cart_v1";

type Action =
  | { type: "ADD"; product: Product; quantity: number }
  | { type: "REMOVE"; productId: string }
  | { type: "UPDATE"; productId: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; state: CartState };

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "HYDRATE":
      return action.state;
    case "ADD": {
      const existing = state.items.find((i) => i.id === action.product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.product.id
              ? { ...i, quantity: Math.min(99, i.quantity + action.quantity) }
              : i,
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { id: action.product.id, product: action.product, quantity: Math.min(99, Math.max(1, action.quantity)) },
        ],
      };
    }
    case "REMOVE":
      return { items: state.items.filter((i) => i.id !== action.productId) };
    case "UPDATE":
      return {
        items: state.items
          .map((i) => (i.id === action.productId ? { ...i, quantity: Math.max(1, Math.min(99, action.quantity)) } : i))
          .filter((i) => i.quantity > 0),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  // hydrate
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartState;
        if (parsed && Array.isArray(parsed.items)) {
          dispatch({ type: "HYDRATE", state: parsed });
        }
      }
    } catch {}
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    dispatch({ type: "ADD", product, quantity });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    dispatch({ type: "REMOVE", productId });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: "UPDATE", productId, quantity });
  }, []);

  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const totals = useMemo(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
    return { subtotal, totalItems };
  }, [state.items]);

  const value: CartContextValue = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal: totals.subtotal,
    totalItems: totals.totalItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
