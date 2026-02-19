// src/app/catalog/actions.ts (SERVER action-заглушка)
'use server';

import { API_URL } from '@/var/api';

export async function addToCart(payload: { productId: number; qty: number }) {
    try {
        await fetch(`${API_URL}/cart`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            cache: 'no-store',
        });
    } catch {
        // console.error('addToCart error', e);
    }
}
