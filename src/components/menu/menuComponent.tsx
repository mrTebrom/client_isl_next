// src/components/menu/menuComponent.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { BrandModel } from '@/types/brand';
import type { LeaderModel } from '@/types/leader';
import { normalizeImageUrl } from '@/lib/image-utils';
import PopularItem from './PopularItem';

// helpers
export function withBase(url?: string) {
    return normalizeImageUrl(url);
}

// ── Popular list (как в iOS Settings)
export function PopularList({
    items,
    onClick,
    limit = 4,
}: {
    items: LeaderModel[];
    onClick?: () => void;
    limit?: number;
}) {
    if (!items?.length) return null;
    const list = items.slice(0, limit);

    return (
        <section className='mt-4'>
            <h3 className='mb-2 text-[14px] text-gray-600'>Популярное</h3>
            <ul className='rounded-2xl bg-white overflow-hidden'>
                {list.map((l, idx) => (
                    <PopularItem key={l.id} leader={l} onClick={onClick} isLast={idx === list.length - 1} />
                ))}
            </ul>
        </section>
    );
}

// ── Brands strip (горизонтальная лента)
export function BrandsRow({ brands, onClick }: { brands: BrandModel[]; onClick?: () => void }) {
    if (!brands?.length) return null;

    return (
        <section className='mt-5'>
            <h3 className='mb-2 text-[14px] text-gray-600'>Бренды</h3>
            <ul className='-mx-4 px-4 flex gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
                {brands.map((b) => (
                    <li key={b.id} className='shrink-0'>
                        <Link
                            href={`/brand/${b.name ?? b.id}`}
                            onClick={onClick}
                            className='block'
                            aria-label={`Бренд: ${b.name}`}
                        >
                            <span className='relative block h-14 w-14 overflow-hidden rounded-xl bg-white'>
                                <Image
                                    src={normalizeImageUrl(b.image)}
                                    alt={b.name}
                                    fill
                                    sizes='56px'
                                    className='object-contain'
                                />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
