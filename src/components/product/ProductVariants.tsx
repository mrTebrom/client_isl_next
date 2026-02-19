'use client';

import { useState } from 'react';
import type { ProductModel } from '@/types/product';
import { fmtPrice } from '@/lib/price';

interface ProductVariantsProps {
    product: ProductModel;
    onVariantSelect?: (variant: { id: number; variantName: string; price: number }) => void;
}

export default function ProductVariants({ product, onVariantSelect }: ProductVariantsProps) {
    const [selectedVariant, setSelectedVariant] = useState<ProductModel | null>(null);

    // Показываем, если есть варианты
    if (!product.variants?.length) {
        return null;
    }

    const handleVariantSelect = (variant: any) => {
        setSelectedVariant(variant as any);
        onVariantSelect?.({ id: variant.id, variantName: variant.variantName, price: Number(variant.price) });
    };

    return (
        <div className='space-y-4'>
            <div>
                <h3 className='text-lg font-semibold mb-3'>Выберите вариант:</h3>
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2'>
                    {product.variants.map((variant: any) => (
                        <button
                            key={variant.id}
                            onClick={() => handleVariantSelect(variant)}
                            className={`
                p-3 border rounded-lg text-sm font-medium transition-all
                ${
                    (selectedVariant as any)?.id === variant.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }
              `}
                        >
                            <div className='text-center'>
                                <div className='font-semibold'>{variant.variantName}</div>
                                <div className='text-xs text-gray-600 mt-1'>{fmtPrice(Number(variant.price))} ₸</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
