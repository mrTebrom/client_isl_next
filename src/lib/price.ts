// src/lib/price.ts
export function fmtPrice(n: number) {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'KZT',
        maximumFractionDigits: 0,
    }).format(n);
}
