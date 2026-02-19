// src/components/discount/DiscountBanner.tsx
'use client';

import { useDiscount } from '@/hook/useDiscount';
import { DiscountMode, DiscountType } from '@/types/discount';

export default function DiscountBanner() {
    const { discount, loading } = useDiscount();

    if (
        loading ||
        !discount ||
        !discount.isActive ||
        discount.discont !== DiscountType.DISCONT
    ) {
        return null;
    }

    const value =
        typeof discount.value === 'string'
            ? parseFloat(discount.value)
            : discount.value;
    const discountText =
        discount.discountMode === DiscountMode.PERCENT
            ? `${value}%`
            : `${value} ₸`;

    return (
        <div className='bg-gradient-to-r from-red-500 to-pink-500 text-white py-2 px-4 text-center'>
            <div className='flex items-center justify-center gap-2'>
                <span className='text-sm font-medium'>
                    🔥 Глобальная скидка {discountText} на все товары!
                </span>
                <span className='text-xs opacity-90'>
                    Скидка применяется автоматически
                </span>
            </div>
        </div>
    );
}
