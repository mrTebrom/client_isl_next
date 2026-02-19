// src/components/catalog/VariantSelectorExample.tsx
'use client';

import { useState } from 'react';
import type { ProductModel } from '@/types/product';

// Пример использования компонента выбора вариантов
export default function VariantSelectorExample() {
 const [selectedVariant, setSelectedVariant] = useState<{
  id: number;
  variantName: string;
  price: number;
 } | null>(null);
 const [showVariants, setShowVariants] = useState(false);

 // Пример товара с вариантами
 const exampleProduct: ProductModel = {
  id: 1,
  title: 'Пример товара с вариантами',
  price: 1000,
  images: ['/example.jpg'],
  categoryId: 1,
  variants: [
   { id: 1, title: 'Пицца Маленькая', categoryId: 1, variantName: 'Маленький', price: 800 },
   { id: 2, title: 'Пицца Средняя', categoryId: 1, variantName: 'Средний', price: 1000 },
   { id: 3, title: 'Пицца Большая', categoryId: 1, variantName: 'Большой', price: 1200 },
  ],
 };

 return (
  <div className='p-4 border rounded-lg'>
   <h3 className='text-lg font-semibold mb-4'>Пример выбора вариантов товара</h3>

   <div className='space-y-4'>
    <div>
     <h4 className='font-medium mb-2'>Товар: {exampleProduct.title}</h4>
     <p className='text-gray-600'>Цена: {exampleProduct.price} ₸</p>
    </div>

    <div>
     <button type='button' onClick={() => setShowVariants(!showVariants)} className='mb-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600'>
      {showVariants ? 'Скрыть варианты' : 'Показать варианты'}
     </button>

     {showVariants && (
      <>
       <label className='block text-sm font-medium mb-2'>Выберите размер:</label>
       <div className='flex gap-2'>
        {exampleProduct.variants?.map((variant) => (
         <button
          key={variant.id}
          type='button'
          onClick={() =>
           setSelectedVariant({
            id: variant.id,
            variantName: variant.variantName || '',
            price: typeof variant.price === 'string' ? Number(variant.price) : variant.price,
           })
          }
          className={`
                                        px-3 py-2 text-sm rounded-md border transition-all
                                        ${selectedVariant?.id === variant.id ? 'bg-red-500 text-white border-red-500' : 'bg-white text-gray-700 border-gray-300 hover:border-red-300 hover:bg-red-50'}
                                    `}
         >
          <div className='text-center'>
           <div className='font-medium'>{variant.variantName}</div>
           <div className={`text-xs ${selectedVariant?.id === variant.id ? 'text-red-100' : 'text-gray-500'}`}>{variant.price} ₸</div>
          </div>
         </button>
        ))}
       </div>
      </>
     )}
    </div>

    {selectedVariant && (
     <div className='p-3 bg-green-50 border border-green-200 rounded-md'>
      <p className='text-sm text-green-800'>
       Выбран: <strong>{selectedVariant.variantName}</strong> - {selectedVariant.price} ₸
      </p>
     </div>
    )}
   </div>
  </div>
 );
}
