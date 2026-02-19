// src/components/favorites/FavoritesProvider.tsx
'use client';

import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';

type FavItem = {
    id: number;
    title: string;
    price: number;
    image?: string | null;
};

type Ctx = {
    items: FavItem[];
    ids: Set<number>;
    has: (id: number) => boolean;
    toggle: (item: FavItem) => void;
    remove: (id: number) => void;
    clear: () => void;
};

const KEY = 'favorites_v1';
const FavCtx = createContext<Ctx | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<FavItem[]>([]);

    // hydrate из localStorage только на клиенте
    useEffect(() => {
        try {
            const raw = localStorage.getItem(KEY);
            if (raw) setItems(JSON.parse(raw));
        } catch {}
    }, []);

    // persist
    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(items));
        } catch {}
    }, [items]);

    // синхронизация между вкладками
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key === KEY && e.newValue) {
                try {
                    setItems(JSON.parse(e.newValue));
                } catch {}
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const ids = useMemo(() => new Set(items.map((i) => i.id)), [items]);
    const has = (id: number) => ids.has(id);

    const toggle = (item: FavItem) => {
        setItems((prev) =>
            ids.has(item.id)
                ? prev.filter((i) => i.id !== item.id)
                : [...prev, item],
        );
    };
    const remove = (id: number) =>
        setItems((prev) => prev.filter((i) => i.id !== id));
    const clear = () => setItems([]);

    const value = useMemo<Ctx>(
        () => ({ items, ids, has, toggle, remove, clear }),
        [items, ids],
    );

    return <FavCtx.Provider value={value}>{children}</FavCtx.Provider>;
}

export function useFavorites() {
    const ctx = useContext(FavCtx);
    if (!ctx)
        throw new Error('useFavorites must be used inside <FavoritesProvider>');
    return ctx;
}
