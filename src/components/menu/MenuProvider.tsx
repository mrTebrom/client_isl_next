'use client';

import {
    createContext,
    useContext,
    useState,
    ReactNode,
    useCallback,
} from 'react';

type MenuCtx = {
    open: boolean;
    openMenu: () => void;
    closeMenu: () => void;
    toggleMenu: () => void;
};

const Ctx = createContext<MenuCtx | null>(null);

export function MenuProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const openMenu = useCallback(() => setOpen(true), []);
    const closeMenu = useCallback(() => setOpen(false), []);
    const toggleMenu = useCallback(() => setOpen((s) => !s), []);

    return (
        <Ctx.Provider value={{ open, openMenu, closeMenu, toggleMenu }}>
            {children}
        </Ctx.Provider>
    );
}

export function useMenu() {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error('useMenu must be used within <MenuProvider>');
    return ctx;
}
