// src/lib/product.ts
import type { PriceLike, ProductModel } from '@/types/product';

export const parsePrice = (p: PriceLike) =>
    typeof p === 'string' ? Number(p) : p;

/** Превращает относительный путь в полный URL */
export function toFullImage(path: string, base: string) {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    return `${base}${path.startsWith('/') ? '' : '/'}${path}`;
}

/** Адаптер под изображения и цену (если нужно нормализовать) */
export function adaptProduct(p: ProductModel, imageBase: string): ProductModel {
    return {
        ...p,
        images: (p.images ?? []).map((i) => toFullImage(i, imageBase)),
    };
}
