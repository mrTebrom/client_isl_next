// src/components/product/parts/SpecsList.tsx
'use client';

import type { ReactNode } from 'react';

export type SpecItem = { text: string; icon?: ReactNode };

function ShieldIcon() {
    return (
        <svg
            width='18'
            height='18'
            viewBox='0 0 24 24'
            aria-hidden='true'
            className='shrink-0 text-gray-600'
        >
            <path
                fill='currentColor'
                d='M12 2l7 3v6c0 5-3.4 9.7-7 11-3.6-1.3-7-6-7-11V5l7-3z'
            />
        </svg>
    );
}
function DropIcon() {
    return (
        <svg
            width='18'
            height='18'
            viewBox='0 0 24 24'
            aria-hidden='true'
            className='shrink-0 text-gray-600'
        >
            <path
                fill='currentColor'
                d='M12 2C12 2 5 9 5 13.5 5 17.1 8.1 20 12 20s7-2.9 7-6.5C19 9 12 2 12 2z'
            />
        </svg>
    );
}
function WrenchIcon() {
    return (
        <svg
            width='18'
            height='18'
            viewBox='0 0 24 24'
            aria-hidden='true'
            className='shrink-0 text-gray-600'
        >
            <path
                fill='currentColor'
                d='M22.7 19.3l-6.4-6.4a6 6 0 01-7.9-7.9l3.2 3.2l2.1-.7l.7-2.1L11.2 1A6 6 0 013.3 8.8l6.4 6.4l-4.1 4.1a1.5 1.5 0 002.1 2.1l4.1-4.1l6.4 6.4a1.5 1.5 0 002.1-2.1z'
            />
        </svg>
    );
}
function RecycleIcon() {
    return (
        <svg
            width='18'
            height='18'
            viewBox='0 0 24 24'
            aria-hidden='true'
            className='shrink-0 text-gray-600'
        >
            <path
                fill='currentColor'
                d='M7.1 6.4L9 3l2.1 3.4H7.1zM4 8l2.3-1.3l1.8 3.2L6.5 12H2l2-4zM16.9 6.4H12.9L15 3l1.9 3.4zM22 12h-4.5l-1.6-2.1l1.8-3.2L20 8l2 4zM12 21l-2-4h4l-2 4zM4 16l3.4 2l1-1.7h3.2L10 21H6l-2-5zM18 16l2 5h-4l-1.6-4.7h3.2L18 16z'
            />
        </svg>
    );
}
function RulerIcon() {
    return (
        <svg
            width='18'
            height='18'
            viewBox='0 0 24 24'
            aria-hidden='true'
            className='shrink-0 text-gray-600'
        >
            <path
                fill='currentColor'
                d='M3 16.5L16.5 3L21 7.5L7.5 21L3 16.5zm10.6-8.5l1.4 1.4l-2.1 2.1l1.4 1.4l2.1-2.1l1.4 1.4l-2.1 2.1l1.4 1.4l2.1-2.1l1.4 1.4L7.5 19.6L4.4 16.5L13.6 8z'
            />
        </svg>
    );
}
function WeightIcon() {
    return (
        <svg
            width='18'
            height='18'
            viewBox='0 0 24 24'
            aria-hidden='true'
            className='shrink-0 text-gray-600'
        >
            <path
                fill='currentColor'
                d='M6 7h12l3 14H3L6 7zm6-5a4 4 0 014 4H8a4 4 0 014-4z'
            />
        </svg>
    );
}
function DotIcon() {
    return (
        <span
            className='inline-block h-[6px] w-[6px] rounded-full bg-gray-400 mt-1.5 mr-1.5'
            aria-hidden='true'
        />
    );
}

function pickIcon(line: string) {
    const t = line.toLowerCase();
    if (t.includes('защит') || t.includes('protect')) return <ShieldIcon />;
    if (t.includes('влаг') || t.includes('вода') || t.includes('water'))
        return <DropIcon />;
    if (t.includes('установ') || t.includes('install') || t.includes('монтаж'))
        return <WrenchIcon />;
    if (t.includes('эко') || t.includes('eco') || t.includes('переработ'))
        return <RecycleIcon />;
    if (
        t.includes('размер') ||
        t.includes('длина') ||
        t.includes('ширина') ||
        t.includes('высота') ||
        t.includes('мм') ||
        t.includes('см') ||
        t.includes('габар')
    )
        return <RulerIcon />;
    if (t.includes('вес') || t.includes('кг') || t.includes('гр'))
        return <WeightIcon />;
    return <DotIcon />;
}

export default function SpecsList({ items }: { items: SpecItem[] }) {
    return (
        <div className='space-y-3'>
            {items.map((it, i) => {
                const icon = it.icon ?? pickIcon(it.text);
                return (
                    <div
                        key={i}
                        className='flex items-start gap-3 text-sm text-gray-700'
                    >
                        <span className='mt-0.5'>{icon}</span>
                        <span>{it.text}</span>
                    </div>
                );
            })}
        </div>
    );
}
