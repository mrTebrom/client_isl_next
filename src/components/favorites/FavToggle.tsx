'use client';

import type { ProductModel } from '@/types/product';
import { useFavorites } from '@/components/favorites/FavoritesProvider';

export default function FavToggle({ product }: { product: ProductModel }) {
    const { has, toggle } = useFavorites();
    const active = has(product.id);

    return (
        <button
            type='button'
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggle({
                    id: product.id,
                    title: product.title,
                    price: Number(product.price),
                    image: product.images?.[0] ?? null,
                });
            }}
            aria-pressed={active}
            aria-label={active ? 'Убрать из закладок' : 'В закладки'}
            className='absolute right-2 top-2 z-10 rounded-full p-2
                 bg-white/80 backdrop-blur border border-gray-200
                 hover:bg-white active:scale-95 transition shadow-sm'
        >
            <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                className={`h-5 w-5 ${
                    active
                        ? 'fill-rose-500 text-rose-500'
                        : 'fill-none text-gray-600'
                }`}
                stroke='currentColor'
                strokeWidth={1.8}
            >
                <path d='M21 8.25c0 5.25-9 11.25-9 11.25S3 13.5 3 8.25A4.75 4.75 0 0 1 7.75 3.5c1.65 0 3.09.86 4 2.15.91-1.29 2.35-2.15 4-2.15A4.75 4.75 0 0 1 21 8.25Z' />
            </svg>
        </button>
    );
}
