// src/components/catalog/MobileFilters.tsx
'use client';

import { useRef, useState } from 'react';

export default function MobileFilters({
    summary = 'Фильтры',
    children,
    duration = 300,
}: {
    summary?: string;
    children: React.ReactNode;
    duration?: number; // ms
}) {
    const [open, setOpen] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);
    const animRef = useRef<AbortController | null>(null);

    const toggle = () => {
        const el = contentRef.current;
        if (!el) return;

        // отменяем прошлую анимацию, если была
        animRef.current?.abort();
        const ac = new AbortController();
        animRef.current = ac;

        const startHeight = el.offsetHeight; // текущая высота в px
        const willOpen = !open;

        // Если открываем — сначала измерим targetHeight
        if (willOpen) {
            // временно выставим height:auto, чтобы узнать scrollHeight
            el.style.height = 'auto';
            const targetHeight = el.scrollHeight;

            // возвращаем в старт и анимируем к целевой
            el.style.height = `${startHeight}px`;
            el.style.overflow = 'hidden';
            el.style.transition = `height ${duration}ms ease`;

            // следующий кадр — запускаем анимацию
            requestAnimationFrame(() => {
                if (ac.signal.aborted) return;
                el.style.height = `${targetHeight}px`;
            });

            const onEnd = () => {
                if (ac.signal.aborted) return;
                el.style.height = 'auto'; // фикс, чтобы внутри можно было менять размер
                el.style.transition = '';
                el.style.overflow = '';
                setOpen(true);
                el.removeEventListener('transitionend', onEnd);
            };
            el.addEventListener('transitionend', onEnd);
        } else {
            // закрываем: из auto в фикс
            const currentHeight = el.scrollHeight;
            el.style.height = `${currentHeight}px`;
            el.style.overflow = 'hidden';
            el.style.transition = `height ${duration}ms ease`;

            // следующий кадр — к 0
            requestAnimationFrame(() => {
                if (ac.signal.aborted) return;
                el.style.height = '0px';
            });

            const onEnd = () => {
                if (ac.signal.aborted) return;
                el.style.transition = '';
                el.style.overflow = '';
                // оставим height:0, чтобы было скрыто
                setOpen(false);
                el.removeEventListener('transitionend', onEnd);
            };
            el.addEventListener('transitionend', onEnd);
        }
    };

    return (
        <div
            className='mt-3 rounded-xl border border-gray-200 bg-white'
            style={{ overflow: 'hidden' }}
        >
            <button
                type='button'
                onClick={toggle}
                aria-expanded={open}
                className='flex w-full items-center justify-between px-4 py-2 text-sm font-medium text-gray-900'
            >
                {summary}
                <svg
                    viewBox='0 0 24 24'
                    className={`h-5 w-5 transition-transform ${
                        open ? 'rotate-180' : ''
                    }`}
                >
                    <path
                        d='M6 9l6 6 6-6'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                    />
                </svg>
            </button>

            {/* Контейнер, который анимируем высотой */}
            <div ref={contentRef} style={{ height: 0 }} aria-hidden={!open}>
                <div className='border-t border-gray-200  pt-2'>{children}</div>
            </div>
        </div>
    );
}
