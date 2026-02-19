// src/components/catalog/SimpleVariantExample.tsx
'use client';

import { useState } from 'react';

// Простой пример упрощенных вариантов
export default function SimpleVariantExample() {
 const [selectedVariant, setSelectedVariant] = useState<{
  id: number;
  variantName: string;
  price: number;
 } | null>(null);

 // Примеры вариантов (только название и цена)
 const variants = [
  { id: 1, variantName: 'Маленький', price: 800 },
  { id: 2, variantName: 'Средний', price: 1000 },
  { id: 3, variantName: 'Большой', price: 1200 },
 ];

 return (
  <div className='p-4 border rounded-lg'>
   <h3 className='text-lg font-semibold mb-4'>Упрощенные варианты товара</h3>

   <div className='space-y-4'>
    <div>
     <h4 className='font-medium mb-2'>Выберите размер:</h4>
     <div className='flex gap-2'>
      {variants.map((variant) => (
       <button
        key={variant.id}
        type='button'
        onClick={() => setSelectedVariant(variant)}
        className={`
                  px-3 py-2 text-sm rounded-md border transition-all
                  ${selectedVariant?.id === variant.id ? 'bg-red-500 text-white border-red-500' : 'bg-white text-gray-700 border-gray-300 hover:border-red-300 hover:bg-red-50'}
                `}
       >
        <div className='text-center'>
         <div className='font-medium text-sm'>{variant.variantName}</div>
         <div className={`text-xs mt-1 ${selectedVariant?.id === variant.id ? 'text-red-100' : 'text-gray-500'}`}>{variant.price} ₸</div>
        </div>
       </button>
      ))}
     </div>
    </div>

    {selectedVariant && (
     <div className='p-3 bg-green-50 border border-green-200 rounded-md'>
      <p className='text-sm text-green-800'>
       Выбран: <strong>{selectedVariant.variantName}</strong> - {selectedVariant.price} ₸
      </p>
     </div>
    )}
   </div>

   <div className='mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg'>
    <h5 className='font-semibold text-blue-800 mb-2'>Что изменилось:</h5>
    <ul className='text-sm text-blue-700 space-y-1'>
     <li>✅ Убраны лишние поля (артикул, остаток)</li>
     <li>✅ Оставлены только название и цена</li>
     <li>✅ Увеличен размер кнопок для лучшего UX</li>
     <li>✅ Улучшена читаемость текста</li>
    </ul>
   </div>
  </div>
 );
}
