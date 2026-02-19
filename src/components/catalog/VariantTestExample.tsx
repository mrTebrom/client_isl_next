// src/components/catalog/VariantTestExample.tsx
'use client';

// import { useState } from 'react';
import type { ProductModel } from '@/types/product';
import ProductCard from './ProductCard';

// Тестовый компонент для демонстрации работы с вариантами
export default function VariantTestExample() {
 // Пример товара БЕЗ вариантов
 const productWithoutVariants: ProductModel = {
  id: 1,
  title: 'Товар без вариантов',
  price: 1000,
  images: ['/example1.jpg'],
  categoryId: 1,
 };

 // Пример товара С вариантами (но в каталоге variants не загружаются)
 const productWithVariants: ProductModel = {
  id: 2,
  title: 'Товар с вариантами',
  price: 1000,
  images: ['/example2.jpg'],
  categoryId: 1,
  // variants не загружаются в каталоге, но есть в API
 };

 return (
  <div className='p-4 space-y-6'>
   <h2 className='text-xl font-bold mb-4'>Тест логики вариантов</h2>

   <div className='space-y-4'>
    <div>
     <h3 className='text-lg font-semibold mb-2'>Товар без вариантов:</h3>
     <p className='text-sm text-gray-600 mb-2'>Должна показываться кнопка &quot;В корзину&quot; сразу</p>
     <div className='w-64'>
      <ProductCard product={productWithoutVariants} />
     </div>
    </div>

    <div>
     <h3 className='text-lg font-semibold mb-2'>Товар с вариантами:</h3>
     <p className='text-sm text-gray-600 mb-2'>Сначала &quot;Загрузка...&quot;, потом &quot;Выбрать вариант&quot;, после нажатия - кнопки вариантов</p>
     <div className='w-64'>
      <ProductCard product={productWithVariants} />
     </div>
    </div>
   </div>

   <div className='mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg'>
    <h4 className='font-semibold text-blue-800 mb-2'>Как это работает:</h4>
    <ul className='text-sm text-blue-700 space-y-1'>
     <li>
      1. <strong>Загрузка...</strong> - проверяем наличие вариантов через API
     </li>
     <li>
      2. <strong>В корзину</strong> - если вариантов нет
     </li>
     <li>
      3. <strong>Выбрать вариант</strong> - если варианты есть, но не показаны
     </li>
     <li>
      4. <strong>Кнопки вариантов</strong> - после нажатия &quot;Выбрать вариант&quot;
     </li>
     <li>
      5. <strong>В корзину</strong> - после выбора конкретного варианта
     </li>
    </ul>
   </div>
  </div>
 );
}
