// src/components/catalog/sort.types.ts
export type SortValue =
    | 'price_asc'
    | 'price_desc'
    | 'created_desc' // по новизне
    | 'created_asc'; // по старости

export const SORT_LABEL: Record<SortValue, string> = {
    price_asc: 'По цене (возр.)',
    price_desc: 'По цене (убыв.)',
    created_desc: 'По новизне',
    created_asc: 'По старости',
};

export function isSort(v: unknown): v is SortValue {
    return (
        v === 'price_asc' ||
        v === 'price_desc' ||
        v === 'created_desc' ||
        v === 'created_asc'
    );
}
