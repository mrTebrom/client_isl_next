'use client';

import { useState } from 'react';

export default function BuyBox({
    productId,
    disabled,
}: {
    productId: number;
    disabled?: boolean;
}) {
    const [qty, setQty] = useState(1);
    const [busy, setBusy] = useState(false);
    const [msg, setMsg] = useState<string | null>(null);

    async function addToCart() {
        try {
            setBusy(true);
            setMsg(null);
            // дергаем прокси-роут next → он сервером обратится к твоему Nest
            const r = await fetch('/api/cart/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId, qty }),
            });
            if (!r.ok) throw new Error('Не удалось добавить в корзину');
            setMsg('Добавлено в корзину');
        } catch (e: any) {
            setMsg(e.message || 'Ошибка');
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className='flex items-center gap-3'>
            <div className='flex items-center border rounded-md overflow-hidden'>
                <button
                    type='button'
                    className='px-3 py-2'
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                    −
                </button>
                <input
                    className='w-12 text-center outline-none'
                    value={qty}
                    onChange={(e) =>
                        setQty(Math.max(1, Number(e.target.value) || 1))
                    }
                />
                <button
                    type='button'
                    className='px-3 py-2'
                    onClick={() => setQty((q) => q + 1)}
                >
                    +
                </button>
            </div>

            <button
                type='button'
                onClick={addToCart}
                disabled={busy || disabled}
                className='flex-1 h-10 rounded-md bg-gray-800 text-white text-sm disabled:opacity-60'
            >
                {busy ? 'Добавление…' : 'В корзину'}
            </button>

            {msg && <span className='text-xs text-gray-500'>{msg}</span>}
        </div>
    );
}
