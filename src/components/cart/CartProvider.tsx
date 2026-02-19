// src/components/cart/CartProvider.tsx
'use client';

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import type { CartLine } from '@/types/cart';

type State = {
 open: boolean;
 items: Record<string, CartLine>; // ключ = `${productId}:${variantId ?? 0}`
};

type Action =
 | { type: 'OPEN' }
 | { type: 'CLOSE' }
 | { type: 'TOGGLE' }
 | { type: 'SET'; payload: Record<string, CartLine> }
 | { type: 'ADD'; payload: CartLine }
 | { type: 'INC'; key: string }
 | { type: 'DEC'; key: string }
 | { type: 'REMOVE'; key: string }
 | { type: 'CLEAR' };

const LS_KEY = 'cart:v2';

function makeKey(line: { id: number; variantId?: number }): string {
 return `${line.id}:${line.variantId ?? 0}`;
}

function reducer(state: State, action: Action): State {
 switch (action.type) {
  case 'OPEN':
   return { ...state, open: true };
  case 'CLOSE':
   return { ...state, open: false };
  case 'TOGGLE':
   return { ...state, open: !state.open };
  case 'SET':
   return { ...state, items: action.payload };
  case 'ADD': {
   const key = makeKey(action.payload);
   const prev = state.items[key];
   const qty = (prev?.qty ?? 0) + (action.payload.qty || 1);
   return {
    ...state,
    items: {
     ...state.items,
     [key]: { ...action.payload, qty },
    },
   };
  }
  case 'INC': {
   const it = state.items[action.key];
   if (!it) return state;
   return {
    ...state,
    items: {
     ...state.items,
     [action.key]: { ...it, qty: it.qty + 1 },
    },
   };
  }
  case 'DEC': {
   const it = state.items[action.key];
   if (!it) return state;
   const qty = Math.max(1, it.qty - 1);
   return {
    ...state,
    items: { ...state.items, [action.key]: { ...it, qty } },
   };
  }
  case 'REMOVE': {
   const next = { ...state.items };
   delete next[action.key];
   return { ...state, items: next };
  }
  case 'CLEAR':
   return { ...state, items: {} };
  default:
   return state;
 }
}

type Ctx = {
 open: boolean;
 items: CartLine[];
 subtotal: number;
 shipping: number;
 total: number;
 openCart: () => void;
 closeCart: () => void;
 toggleCart: () => void;
 add: (line: Omit<CartLine, 'qty'>, qty?: number) => void;
 inc: (id: number, variantId?: number) => void;
 dec: (id: number, variantId?: number) => void;
 remove: (id: number, variantId?: number) => void;
 clear: () => void;
};

const CartContext = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
 const [mounted, setMounted] = useState(false); // защита от гидрации
 const [state, dispatch] = useReducer(reducer, { open: false, items: {} });

 // загрузка из LS
 useEffect(() => {
  try {
   const raw = localStorage.getItem(LS_KEY);
   if (raw) {
    const parsed = JSON.parse(raw) as Record<number, CartLine>;
    dispatch({ type: 'SET', payload: parsed });
   }
  } catch {}
  setMounted(true);
 }, []);

 // сохранение
 useEffect(() => {
  if (!mounted) return;
  try {
   localStorage.setItem(LS_KEY, JSON.stringify(state.items));
  } catch {}
 }, [mounted, state.items]);

 const list = useMemo(() => Object.values(state.items), [state.items]);
 const subtotal = useMemo(() => list.reduce((s, i) => s + i.price * i.qty, 0), [list]);
 const shipping = list.length ? 999 : 0; // 9.99₽ → 999 копеек
 const total = subtotal + shipping;

 const value: Ctx = {
  open: state.open,
  items: list,
  subtotal,
  shipping,
  total,
  openCart: () => dispatch({ type: 'OPEN' }),
  closeCart: () => dispatch({ type: 'CLOSE' }),
  toggleCart: () => dispatch({ type: 'TOGGLE' }),
  add: (line, qty = 1) => dispatch({ type: 'ADD', payload: { ...line, qty } }),
  inc: (id, variantId) => dispatch({ type: 'INC', key: `${id}:${variantId ?? 0}` }),
  dec: (id, variantId) => dispatch({ type: 'DEC', key: `${id}:${variantId ?? 0}` }),
  remove: (id, variantId) => dispatch({ type: 'REMOVE', key: `${id}:${variantId ?? 0}` }),
  clear: () => dispatch({ type: 'CLEAR' }),
 };

 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
 const ctx = useContext(CartContext);
 if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
 return ctx;
}
