// src/components/cart/CartSummary.tsx
'use client';

import { useCart } from './CartProvider';
import { useDiscount } from '@/hook/useDiscount';
import { fmtPrice } from '@/lib/price';

export default function CartSummary() {
    const { items } = useCart();
    const { calculateDiscount } = useDiscount();

    const totals = items.reduce(
        (acc, item) => {
            const priceNum =
                typeof item.price === 'string'
                    ? parseFloat(item.price)
                    : item.price;
            const calculation = calculateDiscount(priceNum);

            const originalTotal = calculation.originalPrice * item.qty;
            const discountedTotal = calculation.discountedPrice * item.qty;

            return {
                originalTotal: acc.originalTotal + originalTotal,
                discountedTotal: acc.discountedTotal + discountedTotal,
                totalDiscount:
                    acc.totalDiscount + (originalTotal - discountedTotal),
            };
        },
        { originalTotal: 0, discountedTotal: 0, totalDiscount: 0 },
    );

    const hasGlobalDiscount = totals.totalDiscount > 0;

    if (items.length === 0) {
        return null;
    }

    return (
        <div className='border-t border-gray-200 pt-4 space-y-2'>
            {hasGlobalDiscount && (
                <>
                    <div className='flex justify-between text-sm text-gray-600'>
                        <span>Подытог:</span>
                        <span>{fmtPrice(totals.originalTotal)}</span>
                    </div>
                    <div className='flex justify-between text-sm text-green-600'>
                        <span>Скидка:</span>
                        <span>-{fmtPrice(totals.totalDiscount)}</span>
                    </div>
                </>
            )}

            <div className='flex justify-between text-lg font-bold'>
                <span>Итого:</span>
                <span
                    className={
                        hasGlobalDiscount ? 'text-red-600' : 'text-gray-900'
                    }
                >
                    {fmtPrice(totals.discountedTotal)}
                </span>
            </div>

            {hasGlobalDiscount && (
                <div className='text-xs text-gray-500 text-center'>
                    Применена глобальная скидка
                </div>
            )}
        </div>
    );
}
