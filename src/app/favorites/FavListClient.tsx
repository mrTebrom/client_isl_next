// src/app/favorites/FavListClient.tsx
'use client';
import ProductCard from '@/components/catalog/ProductCard';
import { useFavorites } from '@/components/favorites/FavoritesProvider';

export default function FavListClient() {
    const { items } = useFavorites();
    if (!items.length) return <div className='text-gray-500'>Пусто</div>;
    // подготавливаем ProductModel для карточки
    const products = items.map((i) => ({
        id: i.id,
        title: i.title,
        price: i.price,
        images: i.image ? [i.image] : [],
        categoryId: 0,
    }));
    return (
        <ul className='grid grid-cols-2 md:grid-cols-3 gap-3'>
            {products.map((p) => (
                <ProductCard key={p.id} product={p} />
            ))}
        </ul>
    );
}
