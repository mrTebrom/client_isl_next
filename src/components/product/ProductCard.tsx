// src/components/product/ProductCard.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useDiscount } from '@/hook/useDiscount';
import { fmtPrice } from '@/lib/price';
import { toSrc } from '@/lib/img';
import type { ProductModel } from '@/types/product';

interface ProductCardProps {
    product: ProductModel;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { calculateDiscount } = useDiscount();

    const priceNum =
        typeof product.price === 'string'
            ? parseFloat(product.price)
            : product.price;
    const calculation = calculateDiscount(priceNum);

    const mainImage = product.images?.[0];
    const imageSrc = mainImage ? toSrc(mainImage) : '';

    return (
        <Link
            href={`/product/${product.id}`}
            className='group block bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow'
        >
            {/* Изображение */}
            <div className='relative aspect-square bg-gray-50'>
                {imageSrc && (
                    <Image
                        src={imageSrc}
                        alt={product.title}
                        fill
                        sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                        className='object-cover group-hover:scale-105 transition-transform duration-300'
                    />
                )}

                {/* Бейдж скидки */}
                {calculation.showDiscount && (
                    <div className='absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium'>
                        -
                        {Math.round(
                            (calculation.discountAmount /
                                calculation.originalPrice) *
                                100,
                        )}
                        %
                    </div>
                )}
            </div>

            {/* Контент */}
            <div className='p-4'>
                <h3 className='font-medium text-gray-900 mb-2 line-clamp-2'>
                    {product.title}
                </h3>

                {/* Цена */}
                <div className='flex items-end gap-2'>
                    <span
                        className={`font-bold text-lg ${
                            calculation.hasDiscount
                                ? 'text-red-600'
                                : 'text-gray-900'
                        }`}
                    >
                        {fmtPrice(calculation.discountedPrice)}
                    </span>

                    {calculation.showDiscount && (
                        <span className='text-gray-400 line-through text-sm'>
                            {fmtPrice(calculation.originalPrice)}
                        </span>
                    )}
                </div>

                {/* Категория */}
                {product.category && (
                    <div className='mt-2 text-sm text-gray-500'>
                        {product.category.name}
                    </div>
                )}
            </div>
        </Link>
    );
}
