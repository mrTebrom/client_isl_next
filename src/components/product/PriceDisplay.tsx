// src/components/product/PriceDisplay.tsx
'use client';

import { useDiscount } from '@/hook/useDiscount';
import { fmtPrice } from '@/lib/price';

interface PriceDisplayProps {
    price: number | string;
    className?: string;
    showOldPrice?: boolean;
}

export default function PriceDisplay({
    price,
    className = '',
    showOldPrice = true,
}: PriceDisplayProps) {
    const { calculateDiscount } = useDiscount();

    const priceNum = typeof price === 'string' ? parseFloat(price) : price;
    const calculation = calculateDiscount(priceNum);

    if (!calculation.hasDiscount) {
        return (
            <div className={`flex items-end gap-3 ${className}`}>
                <div className='text-3xl font-bold leading-none'>
                    {fmtPrice(priceNum)}
                </div>
            </div>
        );
    }

    return (
        <div className={`flex items-end gap-3 ${className}`}>
            <div className='text-3xl font-bold leading-none text-red-600'>
                {fmtPrice(calculation.discountedPrice)}
            </div>
            {calculation.showDiscount && showOldPrice && (
                <>
                    <div className='text-gray-400 line-through'>
                        {fmtPrice(calculation.originalPrice)}
                    </div>
                    <div className='bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium'>
                        -
                        {Math.round(
                            (calculation.discountAmount /
                                calculation.originalPrice) *
                                100,
                        )}
                        %
                    </div>
                </>
            )}
        </div>
    );
}
