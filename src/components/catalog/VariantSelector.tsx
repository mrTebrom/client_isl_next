// src/components/catalog/VariantSelector.tsx
'use client';

import { useState } from 'react';
import { useProductVariants } from '@/hook/useProductVariants';
import { useDiscount } from '@/hook/useDiscount';
import { fmtPrice } from '@/lib/price';
import type { ProductModel } from '@/types/product';

interface VariantSelectorProps {
 product: ProductModel;
 onVariantSelect?: (variant: { id: number; variantName: string; price: number }) => void;
 selectedVariantId?: number;
 showVariants?: boolean; // Показывать ли варианты
}

export default function VariantSelector({ product, onVariantSelect, selectedVariantId, showVariants = false }: VariantSelectorProps) {
 const { variants, loading } = useProductVariants(product.id);
 const { calculateDiscount } = useDiscount();
 const [selectedId, setSelectedId] = useState<number | null>(selectedVariantId || null);

 // Если не нужно показывать варианты, не показываем селектор
 if (!showVariants) {
  return null;
 }

 // Если вариантов нет, не показываем селектор
 if (loading) {
  return (
   <div className='mt-2'>
    <div className='h-8 bg-gray-200 rounded animate-pulse'></div>
   </div>
  );
 }

 if (!variants || variants.length === 0) {
  return null;
 }

 const handleVariantClick = (variant: { id: number; variantName: string; price: number }) => {
  setSelectedId(variant.id);
  onVariantSelect?.(variant);
 };

 return (
  <div className='mt-2'>
   <div className='text-xs text-gray-600 mb-2'>Варианты:</div>
   <div className='flex flex-wrap gap-1'>
    {variants.map((variant) => {
     const priceNum = typeof variant.price === 'string' ? parseFloat(variant.price) : variant.price;
     const calculation = calculateDiscount(priceNum);
     const isSelected = selectedId === variant.id;

     return (
      <button
       key={variant.id}
       type='button'
       onClick={() =>
        handleVariantClick({
         id: variant.id,
         variantName: variant.variantName || 'Вариант',
         price: priceNum,
        })
       }
       className={`
                                 px-3 py-2 text-sm rounded-md border transition-all
                                 ${isSelected ? 'bg-red-500 text-white border-red-500' : 'bg-white text-gray-700 border-gray-300 hover:border-red-300 hover:bg-red-50'}
                             `}
      >
       <div className='text-center'>
        <div className='font-medium text-sm'>{variant.variantName}</div>
        <div className={`text-xs mt-1 ${isSelected ? 'text-red-100' : 'text-gray-500'}`}>{fmtPrice(calculation.discountedPrice)}</div>
       </div>
      </button>
     );
    })}
   </div>
  </div>
 );
}
