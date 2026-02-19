// src/components/cart/CartButton.tsx
'use client';

import { useCart } from './CartProvider';

export function CartButton() {
    const { toggleCart, items } = useCart();
    const count = items.reduce((s, i) => s + i.qty, 0);

    return (
        <button
            type='button'
            onClick={toggleCart}
            className='
            relative inline-flex h-10 items-center 
            gap-2 rounded-lg bg-white p-0 text-sm font-medium text-gray-700 hover:bg-gray-50'
            aria-label='Открыть корзину'
        >
            <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth={1.5}
                className='h-5 w-5'
            >
                <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M3 3h2l2 12h10l2-8H6'
                />
                <circle cx='9' cy='20' r='1.5' />
                <circle cx='17' cy='20' r='1.5' />
            </svg>
            {count > 0 && (
                <span className='absolute -right-2 -top-2 rounded-full bg-rose-600 px-1.5 py-0.5 text-[11px] leading-none text-white'>
                    {count}
                </span>
            )}
        </button>
    );
}
