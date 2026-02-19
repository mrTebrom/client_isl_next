// src/types/cart.ts
export type CartLine = {
    id: number;
    title: string;
    price: number; // числом!
    image?: string | null;
    // Вариант товара (минимум)
    variantId?: number;
    variantName?: string;
    qty: number;
};
