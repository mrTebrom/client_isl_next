// src/components/catalog/ProductCard.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { ProductModel } from '@/types/product';
import { toSrc } from '@/lib/img';
import { fmtPrice } from '@/lib/price';
import { useDiscount } from '@/hook/useDiscount';
import { CartControls } from './cart-controls';
import FavToggle from '@/components/favorites/FavToggle';
import VariantSelector from './VariantSelector';
import { useState } from 'react';

export default function ProductCard({ product }: { product: ProductModel }) {
 const { calculateDiscount } = useDiscount();
 const first = product.images?.[0] ?? null;
 const [selectedVariant, setSelectedVariant] = useState<{
  id: number;
  variantName: string;
  price: number;
 } | null>(null);
 const [showVariants, setShowVariants] = useState(false);

 const priceNum = typeof product.price === 'string' ? parseFloat(product.price) : product.price;
 const calculation = calculateDiscount(priceNum);

 return (
  <li className='relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
   {/* Кнопка закладок в правом верхнем углу */}
   <FavToggle product={product} />

   <Link href={`/product/${product.id}`} className='block'>
    <span className='relative block aspect-square bg-gray-50'>
     {first && <Image src={toSrc(first)} alt={product.title} fill sizes='(max-width:768px) 33vw, 20vw' className='object-cover' />}

     {/* Бейдж скидки */}
     {calculation.showDiscount && <div className='absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium'>-{Math.round((calculation.discountAmount / calculation.originalPrice) * 100)}%</div>}
    </span>
   </Link>

   <div className='px-3 pb-3 pt-2'>
    <h3 className='line-clamp-2 text-[15px] text-gray-900'>{product.title}</h3>

    {/* Цена с учетом скидки */}
    <div className='mt-1 flex items-center gap-2'>
     <span className={`text-[15px] font-semibold ${calculation.hasDiscount ? 'text-red-600' : 'text-gray-900'}`}>{fmtPrice(calculation.discountedPrice)}</span>

     {calculation.showDiscount && <span className='text-[13px] text-gray-400 line-through'>{fmtPrice(calculation.originalPrice)}</span>}
    </div>

    {/* Селектор вариантов */}
    <VariantSelector product={product} onVariantSelect={setSelectedVariant} selectedVariantId={selectedVariant?.id} showVariants={showVariants} />

    <div className='mt-2'>
     <CartControls product={product} selectedVariant={selectedVariant} onShowVariants={() => setShowVariants(true)} showVariants={showVariants} />
    </div>
   </div>
  </li>
 );
}
