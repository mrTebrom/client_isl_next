// src/components/cart/CartItem.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { useDiscount } from '@/hook/useDiscount';
import { toSrc } from '@/lib/img';
import { fmtPrice } from '@/lib/price';

type CartItemData = {
 id: number;
 title: string;
 price: number | string;
 qty: number;
 image?: string | null;
 variantId?: number;
 variantName?: string;
};

export default function CartItem({ item }: { item: CartItemData }) {
 const { inc, dec, remove } = useCart();
 const { calculateDiscount } = useDiscount();
 const img = item.image ? toSrc(item.image) : '';
 // ✅ приводим к числу; если вдруг не парсится — 0
 const priceNum: number = typeof item.price === 'string' ? parseFloat(item.price) : item.price;
 const safePrice = Number.isFinite(priceNum) ? priceNum : 0;

 const calculation = calculateDiscount(safePrice);
 return (
  <div className='flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-2'>
   <Link href={`/product/${item.id}`} className='relative h-16 w-16 overflow-hidden rounded-lg bg-gray-50 shrink-0'>
    {img && <Image src={img} alt={item.title} fill sizes='64px' className='object-cover' />}
   </Link>

   <div className='min-w-0 flex-1'>
    <div className='truncate text-sm font-medium text-gray-900'>{item.title}</div>
    {item.variantName && <div className='text-xs text-gray-500 mt-0.5'>Вариант: {item.variantName}</div>}
    <div className='mt-1 flex items-center gap-2'>
     <span className={`text-sm font-medium ${calculation.hasDiscount ? 'text-red-600' : 'text-gray-600'}`}>{fmtPrice(calculation.discountedPrice)}</span>
     {calculation.showDiscount && <span className='text-xs text-gray-400 line-through'>{fmtPrice(calculation.originalPrice)}</span>}
    </div>

    <div className='mt-2 inline-flex items-center gap-2'>
     <button onClick={() => dec(item.id, (item as any).variantId)} className='h-7 w-7 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 active:scale-95' aria-label='Уменьшить'>
      –
     </button>
     <span className='min-w-[1.25rem] text-center text-sm'>{item.qty}</span>
     <button onClick={() => inc(item.id, (item as any).variantId)} className='h-7 w-7 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 active:scale-95' aria-label='Увеличить'>
      +
     </button>
    </div>
   </div>

   <button onClick={() => remove(item.id, (item as any).variantId)} className='rounded-lg p-2 text-gray-400 hover:bg-gray-100' aria-label='Удалить' title='Удалить'>
    🗑
   </button>
  </div>
 );
}
