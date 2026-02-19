'use client';

import { useMemo, useState } from 'react';
import { useCart } from '@/components/cart/CartProvider';
// import { useDiscount } from '@/hook/useDiscount';

export default function AddToCartPanel({
    productId,
    title,
    price,
    mainImage,
    disabled,
    variant,
}: {
    productId: number;
    title: string;
    price: number;
    mainImage?: string;
    disabled?: boolean;
    variant?: { id?: number; variantName?: string; price?: number };
}) {
    const { add, openCart, items, inc, dec } = useCart();
    // const { calculateDiscount } = useDiscount();

    const line = useMemo(
        () =>
            items.find(
                (i) => i.id === productId && (i.variantId ?? 0) === (variant?.id ?? 0),
            ),
        [items, productId, variant?.id],
    );
    const inCart = !!line;

    const [qty, setQty] = useState(1);
    const displayQty = inCart ? line!.qty : qty;

    const handleDec = () =>
        inCart
            ? dec(productId, variant?.id)
            : setQty((q) => Math.max(1, q - 1));
    const handleInc = () =>
        inCart ? inc(productId, variant?.id) : setQty((q) => q + 1);

    function addToCart(go = false) {
        if (inCart) {
            if (go) openCart();
            return;
        }
        // Используем цену выбранного варианта при наличии
        const linePrice = typeof variant?.price === 'number' ? variant!.price! : price;
        add(
            {
                id: productId,
                title,
                price: linePrice,
                image: mainImage,
                variantId: variant?.id,
                variantName: variant?.variantName,
            } as any,
            qty,
        );
        if (go) openCart();
    }

    return (
        <div className='space-y-3'>
            <Stepper
                label='Кол-во'
                value={displayQty}
                onDec={handleDec}
                onInc={handleInc}
            />

            <div className='grid grid-cols-2 gap-3 pt-1'>
                <button
                    type='button'
                    onClick={() => addToCart(false)}
                    disabled={inCart || disabled}
                    className='h-10 rounded-lg flex items-center justify-center gap-2
                     bg-[#F5F5F5] text-gray-800 hover:bg-gray-50 active:scale-[0.99]
                     disabled:opacity-50 disabled:cursor-not-allowed'
                    aria-label={inCart ? 'Уже в корзине' : 'Добавить в корзину'}
                    title={
                        inCart ? 'Товар уже в корзине' : 'Добавить в корзину'
                    }
                >
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth={1.5}
                        className='h-5 w-5'
                    >
                        <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z'
                        />
                    </svg>
                    {inCart ? 'Уже в корзине' : 'Добавить в корзину'}
                </button>

                <button
                    type='button'
                    onClick={() => addToCart(true)}
                    className='h-10 rounded-lg bg-[#374151] text-white text-sm font-medium
                     hover:bg-gray-700 active:scale-[0.99]'
                >
                    Купить в один клик
                </button>
            </div>
        </div>
    );
}

function Stepper({
    label,
    value,
    onDec,
    onInc,
}: {
    label: string;
    value: number;
    onDec: () => void;
    onInc: () => void;
}) {
    return (
        <div className='flex items-center justify-between'>
            <div className='text-xs text-gray-500'>{label}</div>
            <div className='mt-1 flex items-center justify-between border border-[#D4D4D4] rounded-md'>
                <button
                    onClick={onDec}
                    className='h-7 w-7 flex items-center justify-center rounded-md hover:bg-gray-50 active:scale-95'
                    aria-label='−'
                >
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth={1.5}
                        className='h-3.5 w-3.5'
                    >
                        <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M5 12h14'
                        />
                    </svg>
                </button>
                <span className='px-3 text-sm'>{value}</span>
                <button
                    onClick={onInc}
                    className='h-7 w-7 flex items-center justify-center rounded-md hover:bg-gray-50 active:scale-95'
                    aria-label='+'
                >
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth={1.5}
                        className='h-3.5 w-3.5'
                    >
                        <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M12 4.5v15M19.5 12h-15'
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
}
