// src/components/menu/PopularItem.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { LeaderModel } from '@/types/leader';
import { normalizeImageUrl } from '@/lib/image-utils';
import { useDiscount } from '@/hook/useDiscount';

// helpers
function withBase(url?: string) {
    return normalizeImageUrl(url);
}

function formatPriceKZT(value: string | number) {
    const n = typeof value === 'string' ? Number(value) : value;
    if (Number.isNaN(n)) return '—';
    return new Intl.NumberFormat('ru-KZ', {
        style: 'currency',
        currency: 'KZT',
        maximumFractionDigits: 0,
    }).format(n);
}

export default function PopularItem({
    leader,
    onClick,
    isLast,
}: {
    leader: LeaderModel;
    onClick?: () => void;
    isLast: boolean;
}) {
    const { calculateDiscount } = useDiscount();
    const p = leader.product!;
    const img = p.images?.[0];

    const priceNum = typeof p.price === 'string' ? parseFloat(p.price) : p.price;
    const calculation = calculateDiscount(priceNum);

    return (
        <li>
            <Link
                href={`/product/${p.id}`}
                onClick={onClick}
                className={['flex items-center gap-3 px-0 py-3 active:bg-gray-50', isLast ? '' : ''].join(' ')}
            >
                <span className='relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gray-100'>
                    {img && <Image src={withBase(img)} alt={p.title} fill sizes='48px' className='object-cover' />}

                    {/* Маленький бейдж скидки */}
                    {calculation.showDiscount && (
                        <div className='absolute -top-1 -right-1 bg-red-500 text-white px-1 py-0.5 rounded text-[10px] font-medium leading-none'>
                            -{Math.round((calculation.discountAmount / calculation.originalPrice) * 100)}%
                        </div>
                    )}
                </span>
                <div className='min-w-0 flex-1'>
                    <div className='truncate text-[14px] text-gray-900'>{p.title}</div>

                    {/* Цена с учетом скидки */}
                    <div className='mt-0.5 flex items-center gap-1'>
                        <span
                            className={`text-[13px] ${
                                calculation.hasDiscount ? 'text-red-600 font-medium' : 'text-gray-500'
                            }`}
                        >
                            {formatPriceKZT(calculation.discountedPrice)}
                        </span>

                        {calculation.showDiscount && (
                            <span className='text-[11px] text-gray-400 line-through'>
                                {formatPriceKZT(calculation.originalPrice)}
                            </span>
                        )}
                    </div>
                </div>
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    viewBox='0 0 24 24'
                    fill='currentColor'
                    className='size-5 text-gray-400'
                    aria-hidden='true'
                >
                    <path
                        fillRule='evenodd'
                        d='M9.22 5.47a.75.75 0 0 1 1.06 0l5.25 5.25a.75.75 0 0 1 0 1.06l-5.25 5.25a.75.75 0 1 1-1.06-1.06L13.94 12 9.22 6.53a.75.75 0 0 1 0-1.06Z'
                        clipRule='evenodd'
                    />
                </svg>
            </Link>
        </li>
    );
}
