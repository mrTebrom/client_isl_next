'use client';

import { useState } from 'react';
import type { ProductModel } from '@/types/product';
import ProductVariants from '@/components/product/ProductVariants';
import AddToCartPanel from '@/components/product/parts/AddToCartPanel';

export default function ProductBuyIsland({ product, price, mainImage }: { product: ProductModel; price: number; mainImage?: string }) {
 const [selectedVariant, setSelectedVariant] = useState<{ id?: number; variantName?: string; price?: number } | undefined>(undefined);

 return (
  <div className='space-y-4'>
   <ProductVariants product={product} onVariantSelect={(v) => setSelectedVariant(v)} />

   <AddToCartPanel productId={product.id} title={product.title} price={price} mainImage={mainImage} disabled={product.inStock === false} variant={selectedVariant} />
  </div>
 );
}
