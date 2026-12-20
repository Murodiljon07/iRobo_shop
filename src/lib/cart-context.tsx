"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/products";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  href: string;
  quantity: number;
};

type CartState = { items: CartItem[]; hydrated: boolean };

type CartAction =
  | { type: "HYDRATE"; items: CartItem[] }
  | { type: "ADD"; product: Product }
  | { type: "REMOVE"; id: string }
  | { type: "SET_QTY"; id: string; quantity: number }
  | { type: "CLEAR" };

const STORAGE_KEY = "irobotshop-cart";

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE":
      return { items: action.items, hydrated: true };

    case "ADD": {
      const existing = state.items.find((i) => i.id === action.product.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i,
          ),
        };
      }
      const { id, name, price, image, href } = action.product;
      return {
        ...state,
        items: [...state.items, { id, name, price, image, href, quantity: 1 }],
      };
    }

    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };

    case "SET_QTY":
      if (action.quantity < 1) {
        return {
          ...state,
          items: state.items.filter((i) => i.id !== action.id),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, quantity: action.quantity } : i,
        ),
      };

    case "CLEAR":
      return { ...state, items: [] };

    default:
      return state;
  }
}

type CartContextValue = {
  items: CartItem[];
  totalCount: number;
  totalPrice: number;
  hydrated: boolean;
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    hydrated: false,
  });

  // Sahifa yuklanganda localStorage'dan o'qish
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      dispatch({ type: "HYDRATE", items: saved ? JSON.parse(saved) : [] });
    } catch {
      dispatch({ type: "HYDRATE", items: [] });
    }
  }, []);

  // O'zgarganda saqlash (hydrate bo'lmaguncha saqlamaymiz, aks holda savat o'chib ketadi)
  useEffect(() => {
    if (!state.hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // localStorage to'lgan yoki o'chirilgan bo'lsa, jim o'tamiz
    }
  }, [state.items, state.hydrated]);

  const addItem = useCallback(
    (product: Product) => dispatch({ type: "ADD", product }),
    [],
  );
  const removeItem = useCallback(
    (id: string) => dispatch({ type: "REMOVE", id }),
    [],
  );
  const setQuantity = useCallback(
    (id: string, quantity: number) =>
      dispatch({ type: "SET_QTY", id, quantity }),
    [],
  );
  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      hydrated: state.hydrated,
      totalCount: state.items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      addItem,
      removeItem,
      setQuantity,
      clearCart,
    }),
    [state.items, state.hydrated, addItem, removeItem, setQuantity, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx)
    throw new Error("useCart faqat CartProvider ichida ishlatilishi kerak");
  return ctx;
}
