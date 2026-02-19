// src/components/catalog/cart-controls.tsx
'use client';

import { useCart } from '@/components/cart/CartProvider';
import type { ProductModel } from '@/types/product';
import { toSrc } from '@/lib/img';
import { useProductVariants } from '@/hook/useProductVariants';

interface CartControlsProps {
 product: ProductModel;
 selectedVariant?: {
  id: number;
  variantName: string;
  price: number;
 } | null;
 onShowVariants?: () => void; // Колбэк для показа вариантов
 showVariants?: boolean; // Показывать ли варианты
}

export function CartControls({ product, selectedVariant, onShowVariants, showVariants = false }: CartControlsProps) {
 const { add, inc, dec, items } = useCart();
 const { variants, loading } = useProductVariants(product.id);

 // Ищем товар в корзине с учетом варианта
 const line = items.find((i) => i.id === product.id && i.variantId === selectedVariant?.id);

 // Проверяем, есть ли у товара варианты (динамически через API)
 const hasVariants = !loading && variants && variants.length > 0;

 if (!line) {
  // Показываем загрузку пока проверяем варианты
  if (loading) {
   return (
    <button type='button' className='h-9 w-full rounded-lg bg-gray-400 text-sm font-medium text-white cursor-not-allowed' disabled aria-label='Загрузка...'>
     Загрузка...
    </button>
   );
  }

  // Если есть варианты, но не показаны - показываем кнопку для показа вариантов
  if (hasVariants && !showVariants) {
   return (
    <button type='button' className='h-9 w-full rounded-lg bg-gray-800 text-sm font-medium text-white hover:bg-gray-700 active:scale-[0.99]' onClick={onShowVariants} aria-label='Показать варианты товара'>
     Выбрать вариант
    </button>
   );
  }

  // Если есть варианты, показаны, но не выбран - показываем кнопку выбора
  if (hasVariants && showVariants && !selectedVariant) {
   return (
    <button type='button' className='h-9 w-full rounded-lg bg-gray-400 text-sm font-medium text-white cursor-not-allowed' disabled aria-label='Выберите вариант товара'>
     Выберите вариант
    </button>
   );
  }

  // Если есть варианты и выбран - добавляем выбранный вариант
  if (hasVariants && selectedVariant) {
   return (
    <button
     type='button'
     className='h-9 w-full rounded-lg bg-gray-800 text-sm font-medium text-white hover:bg-gray-700 active:scale-[0.99]'
     onClick={() => {
      add(
       {
        id: product.id,
        title: product.title,
        price: selectedVariant.price,
        image: toSrc(product.images?.[0] ?? null),
        variantId: selectedVariant.id,
        variantName: selectedVariant.variantName,
       },
       1,
      );
     }}
     aria-label='Добавить в корзину'
    >
     В корзину
    </button>
   );
  }

  // Если вариантов нет - добавляем обычный товар
  return (
   <button
    type='button'
    className='h-9 w-full rounded-lg bg-gray-800 text-sm font-medium text-white hover:bg-gray-700 active:scale-[0.99]'
    onClick={() => {
     add(
      {
       id: product.id,
       title: product.title,
       price: Number(product.price),
       image: toSrc(product.images?.[0] ?? null),
      },
      1,
     );
    }}
    aria-label='Добавить в корзину'
   >
    В корзину
   </button>
  );
 }

 return (
  <div
   className='
            flex items-center justify-between
            rounded-lg border border-gray-300 rounded-lg
            px-0 py-1 h-9 w-full 
            bg-gray-800 text-sm font-medium text-white hover:bg-gray-700'
  >
   <button className='h-7 w-7 rounded-md hover:bg-gray-50 active:scale-95 text-white' onClick={() => dec(product.id, selectedVariant?.id)} aria-label='Уменьшить'>
    –
   </button>
   <span className='text-sm'>{line.qty}</span>
   <button className='h-7 w-7 rounded-md hover:bg-gray-50 active:scale-95 text-white' onClick={() => inc(product.id, selectedVariant?.id)} aria-label='Увеличить'>
    +
   </button>
  </div>
 );
}
