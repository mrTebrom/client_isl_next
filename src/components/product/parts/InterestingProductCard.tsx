// src/components/product/parts/InterestingProductCard.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useDiscount } from '@/hook/useDiscount';
import { IMAGE_URL } from '@/var/api';

type RawProduct = {
    id: number;
    title?: string;
    name?: string;
    images?: string[];
    image?: string[] | string;
    price: number | string;
};

function fmtKZT(n: number | string) {
    const v = typeof n === 'string' ? Number(n) : n;
    return new Intl.NumberFormat('ru-KZ', {
        style: 'currency',
        currency: 'KZT',
        maximumFractionDigits: 0,
    }).format(v);
}

function normalizeImages(r: RawProduct): string[] {
    if (Array.isArray(r.images)) return r.images;
    if (Array.isArray(r.image)) return r.image;
    if (typeof r.image === 'string') return [r.image];
    return [];
}

export default function InterestingProductCard({
    product,
}: {
    product: RawProduct;
}) {
    const { calculateDiscount } = useDiscount();

    const img = normalizeImages(product)[0];
    const title = product.title ?? product.name ?? 'Товар';

    const priceNum =
        typeof product.price === 'string'
            ? parseFloat(product.price)
            : product.price;
    const calculation = calculateDiscount(priceNum);

    return (
        <li className='w-[220px] flex-none snap-start'>
            <Link
                href={`/product/${product.id}`}
                className='block rounded-xl border border-gray-200 bg-white hover:shadow'
            >
                <span className='relative block aspect-[4/3] overflow-hidden rounded-t-xl'>
                    {img ? (
                        <Image
                            src={IMAGE_URL + img}
                            alt={title}
                            fill
                            sizes='220px'
                            className='object-cover'
                        />
                    ) : (
                        <span className='block h-full w-full bg-gray-50' />
                    )}

                    {/* Бейдж скидки */}
                    {calculation.showDiscount && (
                        <div className='absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium'>
                            -
                            {Math.round(
                                (calculation.discountAmount /
                                    calculation.originalPrice) *
                                    100,
                            )}
                            %
                        </div>
                    )}
                </span>
                <div className='p-2'>
                    <div className='line-clamp-2 text-sm text-gray-900'>
                        {title}
                    </div>

                    {/* Цена с учетом скидки */}
                    <div className='mt-1 flex items-center gap-2'>
                        <span
                            className={`text-sm font-semibold ${
                                calculation.hasDiscount
                                    ? 'text-red-600'
                                    : 'text-gray-900'
                            }`}
                        >
                            {fmtKZT(calculation.discountedPrice)}
                        </span>

                        {calculation.showDiscount && (
                            <span className='text-xs text-gray-400 line-through'>
                                {fmtKZT(calculation.originalPrice)}
                            </span>
                        )}
                    </div>
                </div>
            </Link>
        </li>
    );
}
