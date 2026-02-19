// src/components/hydrator/AsideHydrator.tsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function AsideHydrator() {
    const pathname = usePathname();

    useEffect(() => {
        const nav = document.querySelector<HTMLElement>('[data-aside="true"]');
        if (!nav) return;

        nav.querySelectorAll<HTMLAnchorElement>('a[data-link]').forEach((a) => {
            const href = a.getAttribute('href') || '/';
            const active =
                href === '/' ? pathname === '/' : pathname.startsWith(href);
            a.setAttribute('data-active', active ? 'true' : 'false');
            if (active) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
        });
    }, [pathname]);

    return null; // ничего не рисуем
}
